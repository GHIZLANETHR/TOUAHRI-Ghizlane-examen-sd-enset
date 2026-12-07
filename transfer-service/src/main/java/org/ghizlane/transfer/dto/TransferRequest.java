package org.ghizlane.transfer.dto;

import org.ghizlane.transfer.command.TransferType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.UUID;

public record TransferRequest(

        @NotNull
        UUID beneficiaryId,

        @NotBlank
        @Pattern(regexp = "\\d{24}")
        String sourceRib,

        @NotNull
        @DecimalMin(value = "100.00", inclusive = false)
        BigDecimal amount,

        String description,

        @NotNull
        TransferType type
) {}
