package org.ghizlane.transfer.query;

import org.ghizlane.transfer.command.*;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "transfers")
public class TransferEntity {

    @Id
    private UUID id;

    private UUID beneficiaryId;

    private String sourceRib;

    private BigDecimal amount;

    private String description;

    private LocalDateTime date;

    @Enumerated(EnumType.STRING)
    private TransferType type;

    @Enumerated(EnumType.STRING)
    private TransferStatus status;

    protected TransferEntity() {}

    public TransferEntity(
            UUID id,
            UUID beneficiaryId,
            String sourceRib,
            BigDecimal amount,
            String description,
            LocalDateTime date,
            TransferType type,
            TransferStatus status) {

        this.id = id;
        this.beneficiaryId = beneficiaryId;
        this.sourceRib = sourceRib;
        this.amount = amount;
        this.description = description;
        this.date = date;
        this.type = type;
        this.status = status;
    }

    public UUID getId() { return id; }
    public UUID getBeneficiaryId() { return beneficiaryId; }
    public String getSourceRib() { return sourceRib; }
    public BigDecimal getAmount() { return amount; }
    public String getDescription() { return description; }
    public LocalDateTime getDate() { return date; }
    public TransferType getType() { return type; }
    public TransferStatus getStatus() { return status; }

    public void setStatus(TransferStatus status) {
        this.status = status;
    }
}