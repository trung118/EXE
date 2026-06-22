package com.duhuong.duhuongbe.repository;

import com.duhuong.duhuongbe.entity.BankInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface BankInfoRepository extends JpaRepository<BankInfo, String> {
    // Only one bank info record expected; get the first one
    Optional<BankInfo> findFirstByOrderByUpdatedAtDesc();
}
