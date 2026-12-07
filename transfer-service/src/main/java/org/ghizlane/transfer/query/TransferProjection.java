package org.ghizlane.transfer.query;

import org.ghizlane.transfer.command.TransferStatus;
import org.ghizlane.transfer.event.*;

import org.axonframework.eventhandling.EventHandler;
import org.springframework.stereotype.Component;

@Component
public class TransferProjection {

    private final TransferRepository repository;

    public TransferProjection(TransferRepository repository) {
        this.repository = repository;
    }

    @EventHandler
    public void on(TransferCreatedEvent event) {

        repository.save(new TransferEntity(
                event.id(),
                event.beneficiaryId(),
                event.sourceRib(),
                event.amount(),
                event.description(),
                event.date(),
                event.type(),
                TransferStatus.PENDING
        ));
    }

    @EventHandler
    public void on(TransferExecutedEvent event) {
        updateStatus(event.id(), TransferStatus.EXECUTED);
    }

    @EventHandler
    public void on(TransferRejectedEvent event) {
        updateStatus(event.id(), TransferStatus.REJECTED);
    }

    @EventHandler
    public void on(TransferCanceledEvent event) {
        updateStatus(event.id(), TransferStatus.CANCELED);
    }

    private void updateStatus(
            java.util.UUID id,
            TransferStatus status) {

        repository.findById(id).ifPresent(transfer -> {
            transfer.setStatus(status);
            repository.save(transfer);
        });
    }
}