// Главные настройки сайта — меняй здесь
window.VC = {
  ip: "193.163.203.131:31568",            // ОСНОВНОЙ адрес сервера
  telegram: "https://t.me/vitacraftika",
  discord: "https://discord.gg/25hHGsCM",
  schedule: "ежедневно с 07:00 до 00:00 по МСК",   // режим работы; пусто = не показывать
  // Запасной способ — Radmin VPN
  vpnNetwork: "VitaCraftika",             // имя сети
  vpnPassword: "kukuruza",                // пароль сети (виден всем на сайте)
  vpnAddress: "26.237.219.107",           // адрес сервера внутри сети Radmin
  // Ссылка на скачивание сборки модов. Файл mods.zip лежит в GitHub Releases (в репозиторий он не влезает).
  modsUrl: "https://github.com/vladkuz1221-star/vitacraftika/releases/latest/download/mods.zip",
  donateUrl: "",   // вставь ссылку на добровольную поддержку (DonationAlerts, Boosty и т.п.)
};
// Ссылка на карту мира (BlueMap/Dynmap), например "https://map.example.com". Пусто = блок-заглушка.
window.VC.mapUrl = "";
// demo:true показывает выдуманный онлайн (только для проверки внешнего вида). На боевом сайте не включай.
window.VC.demo = false;
