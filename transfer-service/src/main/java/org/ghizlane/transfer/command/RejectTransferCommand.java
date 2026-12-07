package org.ghizlane.transfer.command;

import org.axonframework.modelling.command.TargetAggregateIdentifier;
import java.util.UUID;

public record RejectTransferCommand(
        @TargetAggregateIdentifier UUID id,
        String reason
) {}