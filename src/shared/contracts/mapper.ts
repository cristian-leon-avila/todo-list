export interface Mapper<Model, Entity> {
    toModel(entity: Entity): Model;
    toPersistence(model: Model): Entity
}