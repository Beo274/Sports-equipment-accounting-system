package ru.etu.sport.bom.dto;

import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ConfigurationRule {
    @Data
    @NoArgsConstructor
    public static class Condition {
        private Integer parameterId;
        private Integer value;
    }

    private List<List<Condition>> clauses;
}