# Adding Your Own Dish Photos

Drop your photos into this folder using clean lowercase filenames:

- **Hero photo:** `public/images/hero-dish.jpg` (landscape / 4:3 works best)
- **Dish photos:** `public/images/dishes/<id>.jpg` (one per recipe in `src/data/recipes.json`)

After adding a dish photo, set its `"image"` field in `src/data/recipes.json` to `"/images/dishes/<id>.jpg"`.
For the hero photo, set `HERO_DISH_PHOTO = '/images/hero-dish.jpg'` in `src/data/popularDishes.ts`.

## All 30 Dish Filenames

### Veg (16)
1. `gutti-vankaya-kura.jpg`
2. `pesarattu.jpg`
3. `pappu-charu.jpg`
4. `tomato-pappu.jpg`
5. `gongura-pappu.jpg`
6. `palakura-pappu.jpg`
7. `bendakaya-fry.jpg`
8. `dondakaya-fry.jpg`
9. `bangaladumpa-vepudu.jpg`
10. `vankaya-pachadi.jpg`
11. `miriyala-rasam.jpg`
12. `pulihora.jpg`
13. `majjiga-pulusu.jpg`
14. `beerakaya-kura.jpg`
15. `sorakaya-pulusu.jpg`
16. `upma.jpg`

### Egg (5)
17. `guddu-pulusu.jpg`
18. `guddu-kura.jpg`
19. `guddu-vepudu.jpg`
20. `guddu-porutu.jpg`
21. `guddu-biryani.jpg`

### Non-veg (9)
22. `kodi-vepudu.jpg`
23. `kodi-kura.jpg`
24. `kodi-pulusu.jpg`
25. `hyderabadi-chicken-dum-biryani.jpg`
26. `gongura-chicken.jpg`
27. `gongura-mutton.jpg`
28. `mutton-kura.jpg`
29. `chepala-pulusu.jpg`
30. `royyala-iguru.jpg`
