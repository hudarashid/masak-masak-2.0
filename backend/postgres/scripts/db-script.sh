#!/bin/sh

export PGUSER="postgres"

psql -c "CREATE DATABASE masak_masak_db"

psql masak_masak_db -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"