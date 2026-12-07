package org.ghizlane.transfer.service;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import java.util.UUID;

@Component
public class BeneficiaryClient {

    private final RestClient restClient;

    public BeneficiaryClient() {
        this.restClient = RestClient.builder()
                .baseUrl("http://localhost:8081")
                .build();
    }

    public boolean exists(UUID id) {
        try {
            restClient.get()
                    .uri("/api/beneficiaries/{id}", id)
                    .retrieve()
                    .toBodilessEntity();

            return true;
        } catch (Exception exception) {
            return false;
        }
    }
}
