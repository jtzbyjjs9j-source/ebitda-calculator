// Plik: api/index.js

export default function handler(req, res) {
  // 1. Odbieramy dane od klienta (z Twojej strony www)
  const body = JSON.parse(req.body);

  // Tutaj wklejasz swoje funkcje pomocnicze z JavaScriptu
  // np. te, które liczą
  
  const parsePosVal = (val) => { 
      if(!val) return 0;
      let raw = String(val).replace(/\s/g, '').replace(/,/g, '.');
      return Math.abs(parseFloat(raw) || 0); 
  };

  // 2. Pobieramy zmienne z przesłanego formularza
  const R = parsePosVal(body.revenue);
  const capex = parsePosVal(body.capex);
  const ceoCost = parsePosVal(body.ceo_cost) || 720000;
  const staff = parsePosVal(body.staff) || 1;
  const budgetTraining = parsePosVal(body.budget_training);
  
  // Slider values (przychodzą jako liczby 0-100)
  const sChaos = (body.b_chaos || 0) / 100;
  const sEgo = (body.b_ego || 0) / 100;
  const sMicro = (body.b_micro || 0) / 100;
  // ... (musisz tu dopisać odbieranie reszty suwaków) ...

  // 3. TAJNA MATEMATYKA (Tu wklejasz swój algorytm obliczeniowy)
  // Przykładowe obliczenie (uproszczone dla przykładu):
  
  let avgOpFactors = (sMicro + sChaos + sEgo) / 3; // Twoja nowa logika z Constraint Theory idzie tutaj
  let trainingWaste = budgetTraining * Math.min(1.0, avgOpFactors);
  
  // ... reszta Twoich wyliczeń ...
  let opLeakTotal = 1000000; // Tu ma być Twój wynik wyliczony wzorem
  let capLatTotal = 500000;  // Tu Twój wynik
  let execDevalTotal = 200000; // Tu Twój wynik
  let valDragTotal = 3000000; // Tu Twój wynik

  // 4. Odsyłamy TYLKO wyniki (żadnych wzorów!)
  res.status(200).json({
    op_leak: opLeakTotal,
    cap_lat: capLatTotal,
    exec_deval: execDevalTotal,
    val_drag: valDragTotal,
    // Możesz odesłać też inne zmienne potrzebne do wykresu
  });
}
