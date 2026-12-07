package org.ghizlane.beneficiary.query;

import org.ghizlane.beneficiary.event.*;
import org.axonframework.eventhandling.EventHandler;
import org.springframework.stereotype.Component;

@Component
public class BeneficiaryProjection {

    private final BeneficiaryRepository repository;

    public BeneficiaryProjection(BeneficiaryRepository repository) {
        this.repository = repository;
    }

    @EventHandler
    public void on(BeneficiaryCreatedEvent event) {

        BeneficiaryEntity entity = new BeneficiaryEntity(
                event.id(),
                event.firstName(),
                event.lastName(),
                event.rib(),
                event.personType()
        );

        repository.save(entity);
    }

    @EventHandler
    public void on(BeneficiaryDeletedEvent event) {
        repository.deleteById(event.id());
    }
}
