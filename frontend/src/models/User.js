export class User {
  constructor({ id, correoElectronico, createdAt }) {
    this.id = id
    this.correoElectronico = correoElectronico
    this.createdAt = createdAt
  }

  static fromJSON(json) {
    return new User({
      id: json.id,
      correoElectronico: json.correo_electronico,
      createdAt: json.created_at,
    })
  }
}