package ru.etu.sport.order.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateOrderPositionDto {
    @Positive
    @NotNull
    Long productId;

    @Positive
    @NotNull
    BigDecimal unitPrice;
    
    Long quantity;
}
