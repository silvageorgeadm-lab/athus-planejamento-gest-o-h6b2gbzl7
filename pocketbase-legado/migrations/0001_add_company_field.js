migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('_pb_users_auth_')
    if (!col.fields.getByName('company')) {
      col.fields.add(new TextField({ name: 'company' }))
    }
    app.save(col)
  },
  (app) => {
    const col = app.findCollectionByNameOrId('_pb_users_auth_')
    const field = col.fields.getByName('company')
    if (field) col.fields.remove(field)
    app.save(col)
  },
)
