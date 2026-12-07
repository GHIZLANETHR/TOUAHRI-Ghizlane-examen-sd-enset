package org.ghizlane.transfer.command;

import org.axonframework.modelling.command.TargetAggregateIdentifier;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record CreateTransferCommand(
        @TargetAggregateIdentifier UUID id,
        UUID beneficiaryId,
        String sourceRib,
        BigDecimal amount,
        String description,
        LocalDateTime date,
        TransferType type
) {}
