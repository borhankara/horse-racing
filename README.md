# Horse Racing Simulation – Frontend Assessment



## Short Description
A deterministic horse racing simulation built as a frontend assessment.
The project focuses on clean separation between **UI, state orchestration and domain logic**, with reproducible race results driven by a seeded random engine.

## Kısa Tanım
Frontend assessment amacıyla geliştirilmiş, deterministik bir at yarışı simülasyonudur.
Proje; **UI, state yönetimi ve domain mantığının** net ayrımına odaklanır ve seed tabanlı rastgelelik sayesinde tekrar üretilebilir yarış sonuçları sağlar.


## Preview

### Race Running
![Race Running](screenshots/race-running.png)

### Results
![Results Panel](screenshots/results-panel.png)


## Tech Stack
- Vue (Composition API)
- Vuex (modular store architecture)
- TypeScript
- requestAnimationFrame-based animation loop
- No external UI or animation libraries

---

## Project Structure

```
app/
├── constants.ts # Centralized domain & UI constants
├── random.ts # Seeded deterministic RNG utilities
├── factories.ts # Domain data factories (horses, schedule)
├── raceEngine.ts # Pure race simulation engine
├── types.ts # Domain type contracts
│
├── views/
│ └── GameView.vue # Route-level container (composition only)
│
├── components/
│ ├── HorseList.vue # Horse pool visualization
│ ├── SchedulePanel.vue # Generated race schedule
│ ├── RaceTrack.vue # Animated race visualization
│ └── ResultsPanel.vue # Round results & rankings
│
store/
└── modules/
└── game.ts # Game orchestration & lifecycle state

```

## Key Features / Temel Özellikler

- Deterministic race simulation using seeded random number generation  
- Seed tabanlı, tekrar üretilebilir yarış simülasyonu  

- Clear separation of concerns (UI / Store / Domain / Engine)  
- Katmanlar arası net sorumluluk ayrımı  

- Multi-round race schedule generation  
- Çok turlu yarış programı oluşturma  

- Pause and resume support during active races  
- Aktif yarış sırasında duraklatma / devam ettirme  

- UI animations synchronized with simulation timing  
- Simülasyon süresiyle senkronize UI animasyonları  

- Read-only, state-driven UI components  
- State-driven ve yan etkisiz UI bileşenleri  

---

## Testing

Basic unit tests are included to validate core domain behavior.  
Temel domain davranışlarını doğrulamak için unit testler eklenmiştir.

### Covered Areas
- Factory functions (horse pool and race schedule generation)  
  Factory fonksiyonları (at havuzu ve yarış programı üretimi)

- Schedule integrity (round count, distances, lineup size, uniqueness)  
  Yarış programı bütünlüğü (round sayısı, mesafeler, lineup boyutu ve benzersizlik)

- Deterministic behavior using seeded randomness  
  Seed tabanlı rastgelelik ile deterministik davranış

### Run Tests
Testleri Çalıştırma

```bash
npm test
```



## Architectural Notes / Mimari Notlar

- **Race logic** is implemented as pure, framework-agnostic functions.  
- **Yarış mantığı**, framework’ten bağımsız saf fonksiyonlar olarak yazılmıştır.

- **State management** is responsible for orchestration and lifecycle, not rendering.  
- **State yönetimi**, render değil akış ve lifecycle yönetir.

- **UI components** focus only on presentation and animation concerns.  
- **UI bileşenleri**, yalnızca görselleştirme ve animasyondan sorumludur.

- Randomness is centralized and fully reproducible for debugging and testing.  
- Rastgelelik tek merkezden yönetilir ve test/debug için tamamen deterministiktir.

---