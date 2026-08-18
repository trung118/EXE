package com.duhuong.duhuongbe.service.impl;

import com.duhuong.duhuongbe.dto.request.OrderRequest;
import com.duhuong.duhuongbe.dto.response.ApiResponse;
import com.duhuong.duhuongbe.dto.response.BankInfoResponse;
import com.duhuong.duhuongbe.dto.response.OrderResponse;
import com.duhuong.duhuongbe.entity.*;
import com.duhuong.duhuongbe.repository.*;
import com.duhuong.duhuongbe.service.CartService;
import com.duhuong.duhuongbe.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final GreetingCardRepository greetingCardRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;
    private final CartRepository cartRepository;
    private final BankInfoRepository bankInfoRepository;
    private final CartService cartService;
    private final PromotionalRuleRepository promoRuleRepository;

    @Override
    @Transactional
    public OrderResponse createOrder(OrderRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = new Order();
        order.setCustomer(user);
        order.setRecipientName(request.getRecipientName());
        order.setRecipientPhone(request.getRecipientPhone());
        order.setShippingAddress(request.getShippingAddress());
        order.setNote(request.getNote());
        order.setPaymentMethod(request.getPaymentMethod());
        order.setStatus(OrderStatus.PENDING);
        order.setPaymentStatus(PaymentStatus.UNPAID);

        // Greeting card
        if (request.getGreetingCard() != null) {
            GreetingCard card = new GreetingCard();
            card.setRecipientName(request.getGreetingCard().getRecipientName());
            card.setMessage(request.getGreetingCard().getMessage());
            order.setGreetingCard(card);
        }

        // Build order items — from cart OR from explicit item list
        List<OrderItem> orderItems = new ArrayList<>();
        List<OrderRequest.OrderItemRequest> sourceItems;

        if (Boolean.TRUE.equals(request.getCheckoutFromCart())) {
            // Checkout from cart
            Cart cart = cartRepository.findByUserId(user.getId())
                    .orElseThrow(() -> new RuntimeException("Cart is empty"));
            if (cart.getItems().isEmpty()) throw new RuntimeException("Cart is empty");

            for (CartItem ci : cart.getItems()) {
                OrderItem oi = new OrderItem();
                oi.setOrder(order);
                oi.setQuantity(ci.getQuantity());
                oi.setUnitPrice(ci.getUnitPrice());
                oi.setProduct(ci.getProduct());
                oi.setCombo(ci.getCombo());
                orderItems.add(oi);
            }
            // Clear cart after checkout
            cart.getItems().clear();
            cartRepository.save(cart);
        } else {
            // Checkout from explicit item list
            sourceItems = request.getItems();
            if (sourceItems == null || sourceItems.isEmpty())
                throw new RuntimeException("Order must have items");

            for (OrderRequest.OrderItemRequest ir : sourceItems) {
                OrderItem oi = new OrderItem();
                oi.setOrder(order);
                oi.setQuantity(ir.getQuantity());

                if (ir.getProductId() != null) {
                    Product product = productRepository.findById(ir.getProductId())
                            .orElseThrow(() -> new RuntimeException("Product not found: " + ir.getProductId()));
                    oi.setProduct(product);
                    oi.setUnitPrice(product.getPrice());
                } else if (ir.getComboId() != null) {
                    Combo combo = comboRepository.findById(ir.getComboId())
                            .orElseThrow(() -> new RuntimeException("Combo not found: " + ir.getComboId()));
                    oi.setCombo(combo);
                    oi.setUnitPrice(combo.getPrice());
                } else {
                    throw new RuntimeException("Each item needs productId or comboId");
                }
                orderItems.add(oi);
            }
        }
        order.setItems(orderItems);
        applyPromotionalRules(order, orderItems);
        // Recalculate total — gift items return 0 from getSubtotal()
        BigDecimal total = orderItems.stream()
                .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        order.setTotalAmount(total);

        // Decrease stock quantity for each product
        for (OrderItem oi : orderItems) {
            if (oi.getProduct() != null) {
                Product product = oi.getProduct();
                int newStock = (product.getStockQuantity() != null ? product.getStockQuantity() : 0) - oi.getQuantity();
                if (newStock < 0) {
                    throw new RuntimeException("Sản phẩm \"" + product.getName() + "\" không đủ số lượng trong kho");
                }
                product.setStockQuantity(newStock);
                productRepository.save(product);
            }
        }

        Order saved = orderRepository.save(order);
        return toResponse(saved, false);
    }
    
    @Override
    public List<OrderResponse> getUserOrders(String userEmail) {
        User customer = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByCustomerOrderByCreatedAtDesc(customer)
            .stream()
            .map(o -> toResponse(o, false))
            .collect(Collectors.toList());
    }
    
    @Override
    public OrderResponse getOrder(String orderId, String userEmail) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!order.getCustomer().getId().equals(user.getId())
                && user.getRole() != Role.ROLE_ADMIN) {
            throw new RuntimeException("Unauthorized");
        }

        boolean isAdmin = user.getRole() == Role.ROLE_ADMIN;
        return toResponse(order, isAdmin);
    }
    
    @Override
    @Transactional
    public OrderResponse cancelOrder(String orderId, String userEmail) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getCustomer().getEmail().equals(userEmail)) {
            throw new RuntimeException("Unauthorized to cancel this order");
        }

        if (order.getPaymentStatus() == PaymentStatus.PAID) {
            throw new RuntimeException("Không thể huỷ đơn hàng đã thanh toán. Vui lòng liên hệ hỗ trợ.");
        }
        
        if (order.getStatus() != OrderStatus.PENDING) {
            throw new RuntimeException("Only pending orders can be cancelled");
        }
        
        order.setStatus(OrderStatus.CANCELLED);

        // Restore stock quantity for each product
        restoreStockQuantity(order);

        return toResponse(orderRepository.save(order), false);
    }

    @Override
    @Transactional
    public OrderResponse updateOrderStatus(String orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Restore stock if admin cancels order (and it wasn't already cancelled)
        if (status == OrderStatus.CANCELLED && order.getStatus() != OrderStatus.CANCELLED) {
            restoreStockQuantity(order);
        }

        order.setStatus(status);
        return toResponse(orderRepository.save(order), true);
    }

    @Override
    @Transactional
    public OrderResponse markAsPaid(String orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setPaymentStatus(PaymentStatus.PAID);
        order.setStatus(OrderStatus.CONFIRMED);
        return toResponse(orderRepository.save(order), true);
    }

    @Override
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(o -> toResponse(o, true)).toList();
    }

    @Override
    public List<OrderResponse> getOrderByCode(String orderCode, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        boolean isAdmin = user.getRole() == Role.ROLE_ADMIN;
        List<Order> orders;
        if (isAdmin) {
            orders = orderRepository
                    .findByOrderCodeContainingIgnoreCaseOrderByCreatedAtDesc(
                            orderCode
                    );
        } else {
            orders = orderRepository
                    .findByCustomerAndOrderCodeContainingIgnoreCaseOrderByCreatedAtDesc(
                            user,
                            orderCode
                    );
        }
        return orders.stream()
                .map(o -> toResponse(o, isAdmin))
                .toList();
    }

    @Override
    @Transactional
    public void deleteOrder(String orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus() != OrderStatus.CANCELLED) {
            restoreStockQuantity(order);
        }

        orderRepository.delete(order);
    }

    private void applyPromotionalRules(Order order, List<OrderItem> orderItems) {
        List<PromotionalRule> activeRules = promoRuleRepository.findByActiveTrue();
        if (activeRules.isEmpty()) return;

        // Map comboId → total quantity ordered
        Map<String, Integer> comboQtyInOrder = orderItems.stream()
                .filter(oi -> oi.getCombo() != null)
                .collect(Collectors.groupingBy(
                        oi -> oi.getCombo().getId(),
                        Collectors.summingInt(OrderItem::getQuantity)
                ));

        for (PromotionalRule rule : activeRules) {
            Integer comboQty = comboQtyInOrder.get(rule.getTriggerCombo().getId());
            if (comboQty == null) continue;  // this combo not in order

            int totalGiftQty = comboQty * rule.getGiftQuantityPerCombo();

            // Stock check — give as many as stock allows
            Product giftProduct = rule.getGiftProduct();
            int stock = giftProduct.getStockQuantity() != null ? giftProduct.getStockQuantity() : 0;
            totalGiftQty = Math.min(totalGiftQty, stock);
            if (totalGiftQty <= 0) continue;

            OrderItem gift = new OrderItem();
            gift.setOrder(order);
            gift.setProduct(giftProduct);
            gift.setQuantity(totalGiftQty);
            gift.setUnitPrice(BigDecimal.ZERO);
            gift.setGift(true);
            orderItems.add(gift);

            giftProduct.setStockQuantity(stock - totalGiftQty);
            productRepository.save(giftProduct);
        }
    }

    // ── Mapper ───────────────────────────────────────────────────────────────

    private OrderResponse toResponse(Order order, boolean isAdminView) {
        List<OrderResponse.OrderItemResponse> items = order.getItems().stream()
                .map(i -> OrderResponse.OrderItemResponse.builder()
                        .id(i.getId())
                        .productId(i.getProduct() != null ? i.getProduct().getId() : null)
                        .productName(i.getProduct() != null ? i.getProduct().getName() : null)
                        .comboId(i.getCombo() != null ? i.getCombo().getId() : null)
                        .comboName(i.getCombo() != null ? i.getCombo().getName() : null)
                        .quantity(i.getQuantity())
                        .unitPrice(i.getUnitPrice())
                        .subtotal(i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                        .isGift(i.isGift())
                        .build())
                .toList();

        String displayNote = order.getNote();
        
        if (displayNote != null) {
            displayNote = displayNote.replaceAll("^\\[Mã CK:.*?\\]\\s*", "");
        }
        
        String transferCodeForQr = "";
        if (order.getPaymentMethod() == PaymentMethod.BANK_TRANSFER) {
            String phone = order.getRecipientPhone();
            if (phone == null) phone = "";
            transferCodeForQr = "DH" + phone.replaceAll("[^a-zA-Z0-9]", "");
        }
        
        if (isAdminView && order.getPaymentMethod() == PaymentMethod.BANK_TRANSFER) {
            if (displayNote != null && !displayNote.isEmpty()) {
                displayNote = "[Mã CK: " + transferCodeForQr + "] " + displayNote;
            } else {
                displayNote = "[Mã CK: " + transferCodeForQr + "]";
            }
        }

        OrderResponse.OrderResponseBuilder builder = OrderResponse.builder()
                .id(order.getId())
                .orderCode(order.getOrderCode())
                .recipientName(order.getRecipientName())
                .recipientPhone(order.getRecipientPhone())
                .shippingAddress(order.getShippingAddress())
                .note(displayNote)
                .paymentMethod(order.getPaymentMethod())
                .status(order.getStatus())
                .paymentStatus(order.getPaymentStatus())
                .totalAmount(order.getTotalAmount())
                .items(items)
                .createdAt(order.getCreatedAt());

        // Attach bank info with dynamic QR for bank transfer orders
        if (order.getPaymentMethod() == PaymentMethod.BANK_TRANSFER) {
            final String finalTransferCode = transferCodeForQr;
            bankInfoRepository.findFirstByOrderByUpdatedAtDesc().ifPresent(bank -> {
                String dynamicQr = BankInfoResponse.buildVietQrUrl(
                        bank.getBankId(), bank.getAccountNumber(),
                        order.getTotalAmount(), finalTransferCode
                );
                builder.bankInfo(BankInfoResponse.builder()
                        .id(bank.getId())
                        .bankName(bank.getBankName())
                        .accountNumber(bank.getAccountNumber())
                        .accountName(bank.getAccountName())
                        .qrImageUrl(bank.getQrImageUrl())
                        .dynamicQrUrl(dynamicQr)
                        .build());
            });
        }

        return builder.build();
    }

    // ── Stock helper ─────────────────────────────────────────────────────────

    private void restoreStockQuantity(Order order) {
        for (OrderItem oi : order.getItems()) {
            if (oi.getProduct() != null) {
                Product product = oi.getProduct();
                int restored = (product.getStockQuantity() != null ? product.getStockQuantity() : 0) + oi.getQuantity();
                product.setStockQuantity(restored);
                productRepository.save(product);
            }
        }
    }
}