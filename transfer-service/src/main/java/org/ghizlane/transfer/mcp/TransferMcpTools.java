package org.ghizlane.transfer.mcp;

import org.ghizlane.transfer.query.*;
import org.springframework.ai.mcp.annotation.McpTool;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;

@Component
public class TransferMcpTools {

    private final TransferRepository repository;

    public TransferMcpTools(TransferRepository repository) {
        this.repository = repository;
    }

    @McpTool(description =
            "Return all bank transfers")
    public List<TransferEntity> getTransfers() {
        return repository.findAll();
    }

    @McpTool(description =
            "Get a bank transfer by its identifier")
    public TransferEntity getTransferById(String id) {
        return repository.findById(UUID.fromString(id))
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Transfer not found"));
    }
}