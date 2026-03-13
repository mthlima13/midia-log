package com.midialog.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MediaRequest {
    @NotBlank(message = "Título é obrigatório")
    private String title;
    private String creator;
    @NotBlank(message = "Tipo é obrigatório")
    private String type;
    private String category;
    private String status = "Pendente";
    private String progress;
    private Integer rating;
    private String review;
    private String coverUrl;
}
