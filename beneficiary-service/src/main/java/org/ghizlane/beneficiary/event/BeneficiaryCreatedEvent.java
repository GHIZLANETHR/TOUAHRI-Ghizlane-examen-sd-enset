package org.ghizlane.beneficiary.event;

import org.ghizlane.beneficiary.command.PersonType;
import java.util.UUID;

public record BeneficiaryCreatedEvent(
        UUID id,
        String firstName,
        String lastName,
        String rib,
        PersonType personType
) {}
