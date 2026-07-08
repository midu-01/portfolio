package com.portfolio.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;

import com.portfolio.dto.ReorderRequest;
import com.portfolio.model.OrderedDocument;
import com.portfolio.service.OrderedCrudService;

import jakarta.validation.Valid;

/**
 * Shared admin REST surface for a reorderable resume collection: list, create, update, delete and
 * bulk reorder. Subclasses bind a {@code @RequestMapping} path and supply the entity/DTO mapping;
 * Spring resolves the generic {@code D} body type from the concrete subclass at startup.
 *
 * @param <T> the {@link OrderedDocument} entity type
 * @param <D> its request/response DTO type
 */
public abstract class OrderedCrudController<T extends OrderedDocument, D> {

    protected final OrderedCrudService<T> service;

    protected OrderedCrudController(OrderedCrudService<T> service) {
        this.service = service;
    }

    protected abstract D toDto(T entity);

    protected abstract T toEntity(D dto);

    @GetMapping
    public List<D> list() {
        return service.list().stream().map(this::toDto).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public D create(@Valid @RequestBody D dto) {
        return toDto(service.create(toEntity(dto)));
    }

    @PutMapping("/{id}")
    public D update(@PathVariable String id, @Valid @RequestBody D dto) {
        return toDto(service.update(id, toEntity(dto)));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        service.delete(id);
    }

    @PutMapping("/reorder")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void reorder(@Valid @RequestBody ReorderRequest request) {
        service.reorder(request.ids());
    }
}
