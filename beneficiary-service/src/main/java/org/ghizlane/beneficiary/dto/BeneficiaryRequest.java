package org.ghizlane.beneficiary.dto;

import org.ghizlane.beneficiary.command.PersonType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record BeneficiaryRequest(

        @NotBlank
        String firstName,

        @NotBlank
        String lastName,

        @NotBlank
        @Pattern(regexp = "\\d{24}")
        String rib,

        @NotNull
        PersonType personType
) {}
