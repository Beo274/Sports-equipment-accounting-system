package ru.etu.sport.bom.dto;

import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;

/** DNF rule: any clause matches, all conditions in that clause must match. */
@Data
@NoArgsConstructor
public class ConfigurationRule {
    private List<List<Condition>> clauses;

    @Data
    @NoArgsConstructor
    public static class Condition {
        private Integer parameterId;
        private Integer value;
    }
}
