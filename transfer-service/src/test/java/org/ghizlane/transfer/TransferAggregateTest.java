package org.ghizlane.transfer;

import org.ghizlane.transfer.command.*;
import org.ghizlane.transfer.event.*;

import org.axonframework.test.aggregate.AggregateTestFixture;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

class TransferAggregateTest {

    private AggregateTestFixture<TransferAggregate> fixture;

    private UUID id;

    @BeforeEach
    void setUp() {
        fixture = new AggregateTestFixture<>(
                TransferAggregate.class);
        id = UUID.randomUUID();
    }

    private CreateTransferCommand validCommand() {
        return new CreateTransferCommand(
                id,
                UUID.randomUUID(),
                "123456789012345678901234",
                new BigDecimal("500"),
                "Paiement",
                LocalDateTime.now(),
                TransferType.NORMAL
        );
    }

    @Test
    void shouldCreateTransfer() {

        fixture.givenNoPriorActivity()
                .when(validCommand())
                .expectSuccessfulHandlerExecution()
                .expectEvents(
                        new TransferCreatedEvent(
                                id,
                                validCommand().beneficiaryId(),
                                "123456789012345678901234",
                                new BigDecimal("500"),
                                "Paiement",
                                validCommand().date(),
                                TransferType.NORMAL
                        )
                );
    }

    @Test
    void shouldExecutePendingTransfer() {

        fixture.given(new TransferCreatedEvent(
                        id,
                        UUID.randomUUID(),
                        "123456789012345678901234",
                        new BigDecimal("500"),
                        "Paiement",
                        LocalDateTime.now(),
                        TransferType.NORMAL
                ))
                .when(new ExecuteTransferCommand(id))
                .expectSuccessfulHandlerExecution()
                .expectEvents(new TransferExecutedEvent(id));
    }

    @Test
    void shouldNotExecuteCanceledTransfer() {

        fixture.given(
                        new TransferCreatedEvent(
                                id,
                                UUID.randomUUID(),
                                "123456789012345678901234",
                                new BigDecimal("500"),
                                "Paiement",
                                LocalDateTime.now(),
                                TransferType.NORMAL
                        ),
                        new TransferCanceledEvent(id)
                )
                .when(new ExecuteTransferCommand(id))
                .expectException(IllegalStateException.class);
    }

    @Test
    void shouldRejectAmountBelowOrEqualTo100() {

        CreateTransferCommand command =
                new CreateTransferCommand(
                        id,
                        UUID.randomUUID(),
                        "123456789012345678901234",
                        new BigDecimal("100"),
                        "Paiement",
                        LocalDateTime.now(),
                        TransferType.NORMAL
                );

        fixture.givenNoPriorActivity()
                .when(command)
                .expectException(IllegalArgumentException.class);
    }
}