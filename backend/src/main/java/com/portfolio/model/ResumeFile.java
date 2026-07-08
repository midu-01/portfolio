package com.portfolio.model;

import java.time.Instant;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * The owner's uploaded resume, stored as a binary blob in Mongo. There is only ever one ResumeFile
 * document (single-doc collection like {@link Profile}) — uploading replaces it. Resume PDFs are a
 * few MB, well under Mongo's 16 MB document limit, so no GridFS is needed.
 */
@Document(collection = "resume")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeFile {

    @Id
    private String id;

    private String filename;

    private String contentType;

    private long size;

    private byte[] data;

    private Instant uploadedAt;
}
