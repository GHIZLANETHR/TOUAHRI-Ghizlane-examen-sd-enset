package org.ghizlane.transfer.event;

import org.ghizlane.transfer.command.TransferType;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record TransferCreatedEvent(
        UUID id,
        UUID beneficiaryId,
        String sourceRib,
        BigDecimal amount,
        String description,
        LocalDateTime date,
        TransferType type
) {}
