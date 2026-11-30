package ru.etu.sport.bom.dto;

import java.util.Map;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class ConfiguredBomRequest {
    @NotNull @Positive
    private Integer productId;
    @Positive
    private Double quantity = 1.0;
    /** Parameter ID -> configured integer value */
    private Map<Integer,Integer> parameters;
}
