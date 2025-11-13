"use strict";

const { Model, sequelize, DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    static associate(models) {
      //sert à définir des relations
    }
  }

  Book.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 150]
        },
      },
      author: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty:true,
          len: [1, 150]
        },
      },
      availability: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
    },
    {
      //config
      sequelize,
      modelName: "Book", //le nom du model en js
      tableName: "book", //le nom de la table en db
      underscored: true, //snake case -> camelcase
      timestamps: true, //gestion du  created_at et updated_at auto
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );
  return Book;
};

