package com.portfolio.dto;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;

/**
 * Body for the {@code PUT .../reorder} endpoints: the full list of document ids in the desired
 * display order. Each id's {@code order} field is rewritten to its index in this list.
 */
public record ReorderRequest(
        @NotEmpty List<String> ids) {
}
