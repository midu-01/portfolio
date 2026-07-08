package com.portfolio.service;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.model.OrderedDocument;

/**
 * Shared CRUD + reorder logic for the reorderable resume collections. Concrete subclasses only
 * supply their repository, a human-readable resource name (for 404 messages), and the
 * order-sorted finder. Works in entities; DTO mapping stays in the controller layer.
 *
 * @param <T> the {@link OrderedDocument} entity type
 */
public abstract class OrderedCrudService<T extends OrderedDocument> {

    protected final MongoRepository<T, String> repository;
    private final String resourceName;

    protected OrderedCrudService(MongoRepository<T, String> repository, String resourceName) {
        this.repository = repository;
        this.resourceName = resourceName;
    }

    /** All documents sorted ascending by {@code order} (backed by {@code findAllByOrderByOrderAsc}). */
    public abstract List<T> list();

    public T get(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(resourceName, id));
    }

    /** Persist a new document, ignoring any client-supplied id so Mongo assigns one. */
    public T create(T entity) {
        entity.setId(null);
        return repository.save(entity);
    }

    /** Replace the document at {@code id}; 404 if it does not exist. */
    public T update(String id, T entity) {
        get(id); // ensure it exists so a bad id is a 404, not a silent insert
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(String id) {
        get(id);
        repository.deleteById(id);
    }

    /**
     * Rewrite each document's {@code order} to its index in {@code ids}. Every id must exist
     * (any unknown id aborts with a 404 before further saves).
     */
    public void reorder(List<String> ids) {
        List<T> ordered = ids.stream().map(this::get).toList();
        for (int i = 0; i < ordered.size(); i++) {
            T entity = ordered.get(i);
            entity.setOrder(i);
            repository.save(entity);
        }
    }
}
