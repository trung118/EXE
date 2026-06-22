package com.duhuong.duhuongbe.service;

import com.duhuong.duhuongbe.dto.request.ComboRequest;
import com.duhuong.duhuongbe.dto.response.ComboResponse;
import java.util.List;

public interface ComboService {
    List<ComboResponse> getAllCombos();
    ComboResponse getCombo(String id);
    ComboResponse createCombo(ComboRequest request);
    ComboResponse updateCombo(String id, ComboRequest request);
    void deleteCombo(String id);
}