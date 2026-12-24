package com.pelinportfolio.api;

import com.pelinportfolio.api.model.Project;
import com.pelinportfolio.api.repository.ProjectRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@DirtiesContext
class SeedSyncTests {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private CommandLineRunner seedPortfolioData;

    @Test
    void restartingOnAnExistingDatabaseBringsProjectsUpToDate() throws Exception {
        projectRepository.deleteById("trimly");
        projectRepository.save(new Project(
                "auraboard", "Old title", "Old description", List.of("Old"),
                "https://github.com/aeroplein/aura.board", null, null, true, 1,
                "Old role", "Old takeaway", "ivory", "Old category", "old"
        ));

        seedPortfolioData.run();

        assertThat(projectRepository.existsById("trimly")).isTrue();
        assertThat(projectRepository.findById("auraboard").orElseThrow().getTitle())
                .startsWith("Aura Board");
        assertThat(projectRepository.count()).isEqualTo(15);
    }
}
