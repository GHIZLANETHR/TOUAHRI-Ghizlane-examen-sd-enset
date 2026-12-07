package org.ghizlane.transfer.controller;

import org.ghizlane.transfer.command.*;
import org.ghizlane.transfer.dto.TransferRequest;
import org.ghizlane.transfer.query.*;
import org.ghizlane.transfer.service.*;

import jakarta.validation.Valid;

import org.axonframework.commandhandling.gateway.CommandGateway;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.CompletableFuture;

@RestController
@RequestMapping("/api/transfers")
public class TransferController {

    private final CommandGateway commandGateway;
    private final TransferRepository repository;
    private final BalanceValidationService balanceService;
    private final BeneficiaryClient beneficiaryClient;

    public TransferController(
            CommandGateway commandGateway,
            TransferRepository repository,
            BalanceValidationService balanceService,
            BeneficiaryClient beneficiaryClient) {

        this.commandGateway = commandGateway;
        this.repository = repository;
        this.balanceService = balanceService;
        this.beneficiaryClient = beneficiaryClient;
    }

    @PostMapping
    public CompletableFuture<String> create(
            @Valid @RequestBody TransferRequest request) {

        if (!beneficiaryClient.exists(request.beneficiaryId())) {
            throw new IllegalArgumentException(
                    "Beneficiary does not exist");
        }

        if (!balanceService.hasSufficientBalance(
                request.sourceRib(), request.amount())) {
            throw new IllegalArgumentException(
                    "Insufficient balance");
        }

        UUID id = UUID.randomUUID();

        return commandGateway.send(new CreateTransferCommand(
                id,
                request.beneficiaryId(),
                request.sourceRib(),
                request.amount(),
                request.description(),
                LocalDateTime.now(),
                request.type()
        ));
    }

    @PutMapping("/{id}/execute")
    public CompletableFuture<String> execute(
            @PathVariable UUID id) {

        return commandGateway.send(
                new ExecuteTransferCommand(id));
    }

    @PutMapping("/{id}/reject")
    public CompletableFuture<String> reject(
            @PathVariable UUID id,
            @RequestParam String reason) {

        return commandGateway.send(
                new RejectTransferCommand(id, reason));
    }

    @PutMapping("/{id}/cancel")
    public CompletableFuture<String> cancel(
            @PathVariable UUID id) {

        return commandGateway.send(
                new CancelTransferCommand(id));
    }

    @GetMapping
    public List<TransferEntity> findAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public TransferEntity findById(@PathVariable UUID id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException(
                                "Transfer not found"));
    }
}