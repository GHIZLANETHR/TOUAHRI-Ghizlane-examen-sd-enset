package org.ghizlane.beneficiary.mcp;

import org.ghizlane.beneficiary.query.*;
import org.springframework.ai.mcp.annotation.McpTool;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;

@Component
public class BeneficiaryMcpTools {

    private final BeneficiaryRepository repository;

    public BeneficiaryMcpTools(
            BeneficiaryRepository repository) {
        this.repository = repository;
    }

    @McpTool(description =
            "Return the list of bank beneficiaries")
    public List<BeneficiaryEntity> getBeneficiaries() {
        return repository.findAll();
    }

    @McpTool(description =
            "Find a beneficiary using its UUID")
    public BeneficiaryEntity getBeneficiaryById(String id) {
        return repository.findById(UUID.fromString(id))
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Beneficiary not found"));
    }
}