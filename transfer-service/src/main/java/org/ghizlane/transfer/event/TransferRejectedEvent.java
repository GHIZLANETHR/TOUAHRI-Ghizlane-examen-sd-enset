package org.ghizlane.transfer.event;

import java.util.UUID;

public record TransferRejectedEvent(UUID id, String reason) {}
