package com.utm.rescates_backend.controller;

import com.utm.rescates_backend.model.Rescate;
import com.utm.rescates_backend.repository.RescateRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/rescates")
@CrossOrigin(origins = "*")
public class RescateController {

    private final RescateRepository repository;

    public RescateController(RescateRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Rescate> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rescate> buscarPorId(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Rescate crear(@Valid @RequestBody Rescate rescate) {
        rescate.setId(null);
        return repository.save(rescate);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Rescate> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Rescate datos) {

        return repository.findById(id)
                .map(rescate -> {
                    rescate.setTitulo(datos.getTitulo());
                    rescate.setDescripcion(datos.getDescripcion());
                    rescate.setCategoria(datos.getCategoria());
                    rescate.setUrgencia(datos.getUrgencia());
                    rescate.setEstado(datos.getEstado());
                    return ResponseEntity.ok(repository.save(rescate));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}