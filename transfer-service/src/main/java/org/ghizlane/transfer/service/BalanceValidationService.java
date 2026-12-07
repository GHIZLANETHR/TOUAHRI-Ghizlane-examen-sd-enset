package org.ghizlane.transfer.service;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;

@Service
public class BalanceValidationService {

    public boolean hasSufficientBalance(
            String sourceRib,
            BigDecimal amount) {

        return simulateBalanceCheck(sourceRib, amount);
    }

    private boolean simulateBalanceCheck(
            String sourceRib,
            BigDecimal amount) {

        // Simulation du service bancaire de consultation du solde.
        // Exemple : solde disponible fictif de 10 000 DH.

        BigDecimal simulatedBalance =
                new BigDecimal("10000.00");

        return sourceRib != null
                && sourceRib.matches("\\d{24}")
                && simulatedBalance.compareTo(amount) >= 0;
    }
}
