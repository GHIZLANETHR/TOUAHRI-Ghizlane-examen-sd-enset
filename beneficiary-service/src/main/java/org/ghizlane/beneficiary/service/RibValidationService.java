package org.ghizlane.beneficiary.service;

import org.springframework.stereotype.Service;

@Service
public class RibValidationService {

    public boolean isValidRib(String rib) {

        if (rib == null || !rib.matches("\\d{24}")) {
            return false;
        }

        return simulateExternalRibValidation(rib);
    }

    private boolean simulateExternalRibValidation(String rib) {

        // Simulation d'un service bancaire externe.
        // Dans le vrai système, on utiliserait WebClient
        // ou un client REST vers le service bancaire.

        return !rib.startsWith("0000");
    }
}
