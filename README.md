# AXI Motion

AXI (Акси) — видеоредактор для Windows и Android с многодорожечным таймлайном, пресетами, эффектами, переходами и ключевыми кадрами.

**[Официальный сайт и скачивание](https://brawlstarsgame9098-design.github.io/AxiMotion/)** · [Все версии](https://github.com/brawlstarsgame9098-design/AxiMotion/releases) · [Сообщить о баге](https://github.com/brawlstarsgame9098-design/AxiMotion/issues/new?template=bug-report.yml)

Сейчас идёт **открытое бесплатное тестирование**. Этот публичный репозиторий содержит сайт, описание релизов и баг-трекер. Исходный код приложений AXI не публикуется здесь.

| Платформа | Текущая тестовая версия | Страница релиза |
|---|---|---|
| Windows 11 x64 | 4.4.5 | [Скачать EXE и SHA-256](https://github.com/brawlstarsgame9098-design/AxiMotion/releases/tag/windows-v4.4.5) |
| Android 13+ | 4.5 | [Скачать APK и SHA-256](https://github.com/brawlstarsgame9098-design/AxiMotion/releases/tag/android-v4.5) |

Установщики публикуются как отдельные файлы в GitHub Releases. Предыдущие опубликованные релизы будут сохраняться; не скачивайте архив «Source code» вместо установщика.

## Перед установкой

- Windows: EXE пока не имеет доверенной цифровой подписи. SmartScreen может показать предупреждение. Проверьте происхождение файла и SHA-256; не отключайте защиту системы.
- Android: APK подписан ключом AXI, но распространяется вне Google Play. Обновляется поверх совместимой AXI 4.5.x; не удаляйте приложение при обновлении.
- Для проверки скачанного файла откройте PowerShell в папке скачивания и выполните `Get-FileHash -Algorithm SHA256 .\AXI-4.4.5-Setup-Online-x64.exe` (для Android укажите имя APK). Сравните Hash с файлом .sha256 из релиза.
- Сохраните резервные копии проектов .axi.

## Тестирование

[Известные ограничения](KNOWN_ISSUES.md) · [История версий](CHANGELOG.md) · [Открытые баг-репорты](https://github.com/brawlstarsgame9098-design/AxiMotion/issues)

В баг-репорте укажите платформу и версию AXI, модель устройства/систему, шаги воспроизведения, ожидаемый и фактический результат. Логи и записи экрана публикуйте без личных данных.
