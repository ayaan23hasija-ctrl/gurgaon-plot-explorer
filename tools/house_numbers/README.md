# House numbers from approved layout plans (house numbers chat)

How DLF Phase 1 was done on 2 Jan 2027, so the other phases can be done the same way. Nothing here runs on the website.

1. Plan: `dlf_phase1_official_revised_layout.pdf` in Vivaan's Google Drive (DLF revised layout plan, Phase I, May 2016). The scan inside the PDF is taken out with `pdfimages` and turned upright.
2. `reg1.py`, `reg3.py`, `build.py`, `build2.py`: lay our plots over the plan (they are only drawn over it to read it; no plot is moved in the data).
3. `tiles.py`: cuts the plan into enlarged tiles with each row of our plots marked.
4. `READER.md`: the rules every reader follows. Each row is read off the plan twice by readers who do not see each other's work.
5. `merge.py`, `decide.py`, `plan_apply.py`, `dedup.py`: keep a number only where the readings agree; leave a row alone where one reading disagrees with a number already in the data; drop the street where the address would clash with another plot.
6. `sample.py`: 30 random new numbers for a blind second check.
7. `../apply_house_numbers.py research/numbers/<file>.json` writes the result. The file lists every plot changed with its old and new value, so any of it can be put back.
