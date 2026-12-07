package org.ghizlane.transfer.command;

import org.ghizlane.transfer.event.*;

import org.axonframework.commandhandling.CommandHandler;
import org.axonframework.eventsourcing.EventSourcingHandler;
import org.axonframework.modelling.command.AggregateIdentifier;
import org.axonframework.spring.stereotype.Aggregate;

import java.math.BigDecimal;
import java.util.UUID;

import static org.axonframework.modelling.command.AggregateLifecycle.apply;

@Aggregate
public class TransferAggregate {

    @AggregateIdentifier
    private UUID id;

    private TransferStatus status;

    private BigDecimal amount;

    protected TransferAggregate() {}

    @CommandHandler
    public TransferAggregate(CreateTransferCommand command) {

        if (command.amount() == null ||
                command.amount().compareTo(
                        new BigDecimal("100")) <= 0) {
            throw new IllegalArgumentException(
                    "Amount must be greater than 100 DH");
        }

        if (command.beneficiaryId() == null) {
            throw new IllegalArgumentException(
                    "Beneficiary is required");
        }

        if (command.sourceRib() == null ||
                !command.sourceRib().matches("\\d{24}")) {
            throw new IllegalArgumentException(
                    "Invalid source RIB");
        }

        if (command.type() == null) {
            throw new IllegalArgumentException(
                    "Transfer type is required");
        }

        apply(new TransferCreatedEvent(
                command.id(),
                command.beneficiaryId(),
                command.sourceRib(),
                command.amount(),
                command.description(),
                command.date(),
                command.type()
        ));
    }

    @CommandHandler
    public void handle(ExecuteTransferCommand command) {
        requirePending();
        apply(new TransferExecutedEvent(id));
    }

    @CommandHandler
    public void handle(RejectTransferCommand command) {
        requirePending();

        if (command.reason() == null ||
                command.reason().isBlank()) {
            throw new IllegalArgumentException(
                    "Rejection reason is required");
        }

        apply(new TransferRejectedEvent(
                id, command.reason()));
    }

    @CommandHandler
    public void handle(CancelTransferCommand command) {
        requirePending();
        apply(new TransferCanceledEvent(id));
    }

    private void requirePending() {
        if (status != TransferStatus.PENDING) {
            throw new IllegalStateException(
                    "Only PENDING transfers can change status");
        }
    }

    @EventSourcingHandler
    public void on(TransferCreatedEvent event) {
        this.id = event.id();
        this.amount = event.amount();
        this.status = TransferStatus.PENDING;
    }

    @EventSourcingHandler
    public void on(TransferExecutedEvent event) {
        this.status = TransferStatus.EXECUTED;
    }

    @EventSourcingHandler
    public void on(TransferRejectedEvent event) {
        this.status = TransferStatus.REJECTED;
    }

    @EventSourcingHandler
    public void on(TransferCanceledEvent event) {
        this.status = TransferStatus.CANCELED;
    }
}
