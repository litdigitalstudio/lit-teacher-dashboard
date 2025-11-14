exports.up = async function up(pgm) {
  pgm.createSchema("lit", { ifNotExists: true });
};

exports.down = async function down(pgm) {
  pgm.dropSchema("lit", { ifExists: true });
};
