package org.ghizlane.beneficiary.query;

import org.ghizlane.beneficiary.command.PersonType;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(
        name = "beneficiaries",
        uniqueConstraints = @UniqueConstraint(columnNames = "rib")
)
public class BeneficiaryEntity {

    @Id
    private UUID id;

    private String firstName;

    private String lastName;

    @Column(nullable = false, unique = true, length = 24)
    private String rib;

    @Enumerated(EnumType.STRING)
    private PersonType personType;

    protected BeneficiaryEntity() {}

    public BeneficiaryEntity(UUID id, String firstName,
                             String lastName, String rib,
                             PersonType personType) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.rib = rib;
        this.personType = personType;
    }

    public UUID getId() { return id; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getRib() { return rib; }
    public PersonType getPersonType() { return personType; }
}
