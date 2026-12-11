IMAGE_NAME=vvaas/bb-frontend
TAG=latest
CONTAINER_NAME=bb-frontend
BUILD_ENV_FILE ?= .env.production

.PHONY: build build-no-cache run stop rm restart clean logs release

# --- Сборка и Пуш ---
build:
	docker build --no-cache-filter build \
		--secret id=next-env,src="$(BUILD_ENV_FILE)" \
		-t $(IMAGE_NAME):$(TAG) .

build-no-cache:
	docker build --no-cache \
		--secret id=next-env,src="$(BUILD_ENV_FILE)" \
		-t $(IMAGE_NAME):$(TAG) .

push:
	docker push $(IMAGE_NAME):$(TAG)

release: build push

# --- Запустить контейнер ---
run:
	docker run -d \
		--name $(CONTAINER_NAME) \
		-p 8000:8000 \
		$(if $(wildcard .env),--env-file .env) \
		$(IMAGE_NAME):$(TAG)

# Остановить контейнер
stop:
	docker stop $(CONTAINER_NAME) || true

# Удалить контейнер
rm:
	docker rm $(CONTAINER_NAME) || true

# Посмотреть логи (полезно после запуска в фоне)
logs:
	docker logs -f $(CONTAINER_NAME)

# Перезапуск (стоп -> удаление -> билд -> запуск)
restart: stop rm run

# Полная очистка: остановить и удалить контейнер + удалить образ
clean: stop rm
	docker rmi $(IMAGE_NAME):$(TAG) || true
