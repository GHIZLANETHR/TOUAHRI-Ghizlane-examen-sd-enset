package org.ghizlane.beneficiary.command;

import org.ghizlane.beneficiary.event.*;
import org.axonframework.commandhandling.CommandHandler;
import org.axonframework.eventsourcing.EventSourcingHandler;
import org.axonframework.modelling.command.AggregateIdentifier;
import org.axonframework.spring.stereotype.Aggregate;

import java.util.UUID;

import static org.axonframework.modelling.command.AggregateLifecycle.apply;

@Aggregate
public class BeneficiaryAggregate {

    @AggregateIdentifier
    private UUID id;

    private String rib;

    protected BeneficiaryAggregate() {}

    @CommandHandler
    public BeneficiaryAggregate(CreateBeneficiaryCommand command) {

        if (command.firstName() == null ||
                command.firstName().isBlank()) {
            throw new IllegalArgumentException("First name is required");
        }

        if (command.lastName() == null ||
                command.lastName().isBlank()) {
            throw new IllegalArgumentException("Last name is required");
        }

        if (command.rib() == null ||
                !command.rib().matches("\\d{24}")) {
            throw new IllegalArgumentException("Invalid RIB format");
        }

        if (command.personType() == null) {
            throw new IllegalArgumentException("Person type is required");
        }

        apply(new BeneficiaryCreatedEvent(
                command.id(),
                command.firstName(),
                command.lastName(),
                command.rib(),
                command.personType()
        ));
    }

    @CommandHandler
    public void handle(DeleteBeneficiaryCommand command) {

        if (!this.id.equals(command.id())) {
            throw new IllegalArgumentException("Invalid beneficiary");
        }

        apply(new BeneficiaryDeletedEvent(id));
    }

    @EventSourcingHandler
    public void on(BeneficiaryCreatedEvent event) {
        this.id = event.id();
        this.rib = event.rib();
    }

    @EventSourcingHandler
    public void on(BeneficiaryDeletedEvent event) {
        this.id = null;
        this.rib = null;
    }
}
