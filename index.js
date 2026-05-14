const { Sequelize } = require('sequelize');
const defineVenta = require('./models/venta');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite'
});

const Venta = defineVenta(sequelize);

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Conectado a SQLite con Sequelize.');

    await sequelize.sync();
    console.log('Tabla Venta sincronizada.');

    const existing = await Venta.count();
    if (existing === 0) {
      await Venta.bulkCreate([
        {
          fecha: new Date(),
          cliente: 'Cliente Ejemplo',
          sucursal: 'Sucursal Central',
          empleado: 'Empleado 1',
          importe: 1234.56
        },
        {
          fecha: new Date(),
          cliente: 'Otro Cliente',
          sucursal: 'Sucursal Norte',
          empleado: 'Empleado 2',
          importe: 789.0
        }
      ]);
      console.log('Se crearon filas de ejemplo en la tabla Venta.');
    }

    const ventas = await Venta.findAll({ order: [['id', 'ASC']] });
    console.log('\nContenido de la tabla Venta:');
    console.table(ventas.map((venta) => venta.get({ plain: true })));

    const tableInfo = await sequelize.getQueryInterface().describeTable('Venta');
    console.log('\nEstructura de la tabla Venta:');
    console.table(tableInfo);
  } catch (error) {
    console.error('Error: ', error);
  } finally {
    await sequelize.close();
  }
}

main();
