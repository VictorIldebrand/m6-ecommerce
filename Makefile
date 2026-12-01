.PHONY: up down logs test test-end migrate seed clean-data

up:
	npm run up

down:
	npm run down

logs:
	npm run logs

test:
	npm test

test-end:
	npm run test-end

migrate:
	npm run migrate

seed:
	npm run seed

clean-data:
	npm run clean-data
