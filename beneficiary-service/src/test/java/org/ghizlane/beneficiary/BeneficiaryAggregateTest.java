package org.ghizlane.beneficiary;

import org.ghizlane.beneficiary.command.*;
import org.ghizlane.beneficiary.event.*;

import org.axonframework.test.aggregate.AggregateTestFixture;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.UUID;

class BeneficiaryAggregateTest {

    private AggregateTestFixture<BeneficiaryAggregate> fixture;

    @BeforeEach
    void setUp() {
        fixture = new AggregateTestFixture<>(
                BeneficiaryAggregate.class);
    }

    @Test
    void shouldCreateBeneficiary() {

        UUID id = UUID.randomUUID();

        fixture.givenNoPriorActivity()
                .when(new CreateBeneficiaryCommand(
                        id,
                        "Ali",
                        "Amrani",
                        "123456789012345678901234",
                        PersonType.PHYSICAL
                ))
                .expectSuccessfulHandlerExecution()
                .expectEvents(new BeneficiaryCreatedEvent(
                        id,
                        "Ali",
                        "Amrani",
                        "123456789012345678901234",
                        PersonType.PHYSICAL
                ));
    }

    @Test
    void shouldRejectInvalidRib() {

        UUID id = UUID.randomUUID();

        fixture.givenNoPriorActivity()
                .when(new CreateBeneficiaryCommand(
                        id,
                        "Ali",
                        "Amrani",
                        "12345",
                        PersonType.PHYSICAL
                ))
                .expectException(
                        IllegalArgumentException.class);
    }
}