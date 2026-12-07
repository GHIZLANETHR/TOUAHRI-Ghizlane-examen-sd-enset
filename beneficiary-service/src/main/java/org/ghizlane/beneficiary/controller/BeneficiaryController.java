package org.ghizlane.beneficiary.controller;

import org.ghizlane.beneficiary.command.*;
import org.ghizlane.beneficiary.dto.BeneficiaryRequest;
import org.ghizlane.beneficiary.query.*;
import org.ghizlane.beneficiary.service.RibValidationService;

import jakarta.validation.Valid;

import org.axonframework.commandhandling.gateway.CommandGateway;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.CompletableFuture;

@RestController
@RequestMapping("/api/beneficiaries")
public class BeneficiaryController {

    private final CommandGateway commandGateway;
    private final BeneficiaryRepository repository;
    private final RibValidationService ribService;

    public BeneficiaryController(
            CommandGateway commandGateway,
            BeneficiaryRepository repository,
            RibValidationService ribService) {
        this.commandGateway = commandGateway;
        this.repository = repository;
        this.ribService = ribService;
    }

    @PostMapping
    public CompletableFuture<String> create(
            @Valid @RequestBody BeneficiaryRequest request) {

        if (!ribService.isValidRib(request.rib())) {
            throw new IllegalArgumentException("RIB is invalid");
        }

        if (repository.existsByRib(request.rib())) {
            throw new IllegalArgumentException("RIB already exists");
        }

        UUID id = UUID.randomUUID();

        return commandGateway.send(new CreateBeneficiaryCommand(
                id,
                request.firstName(),
                request.lastName(),
                request.rib(),
                request.personType()
        ));
    }

    @GetMapping
    public List<BeneficiaryEntity> findAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public BeneficiaryEntity findById(@PathVariable UUID id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Beneficiary not found"));
    }

    @DeleteMapping("/{id}")
    public CompletableFuture<String> delete(@PathVariable UUID id) {
        if (!repository.existsById(id)) {
            throw new NoSuchElementException("Beneficiary not found");
        }

        return commandGateway.send(new DeleteBeneficiaryCommand(id));
    }
}
