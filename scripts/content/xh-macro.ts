// XH · Macroeconomics, International Economics and Public Economics topics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const XH_MACRO: Record<string, Record<string, TopicContent>> = {
  Macroeconomics: {
    "National income accounting": {
      lesson: [
        { id: "f", type: "formula", label: "Aggregates", expression: "GDP_MP = C + I + G + (X − M);  GNP = GDP + net factor income from abroad;  NNP = GNP − depreciation;  NNP_FC (national income) = NNP_MP − indirect taxes + subsidies" },
        { id: "txt", type: "text", heading: "Methods and measurement", body: "GDP can be measured by the production (value added), income (wages, rent, interest, profit, mixed income) and expenditure methods, which must agree. Intermediate goods, transfer payments and second-hand sales are excluded to avoid double counting. Real GDP uses constant prices; the GDP deflator = nominal/real × 100. In an open economy, GDP − absorption = net exports and the current account equals national saving minus investment (S − I = X − M + NFIA)." },
        { id: "ex", type: "example", title: "National income", question: "GDP_MP = 1000, NFIA = −20, depreciation = 80, indirect taxes = 100, subsidies = 20.", steps: ["GNP_MP = 980", "NNP_MP = 900", "NNP_FC = 900 − 100 + 20"], answer: "National income = 820" },
      ],
      mcqs: [
        ["EASY", "GNP equals GDP plus", ["net factor income from abroad", "depreciation", "indirect taxes", "transfer payments"], "A", "Definition.", "Aggregates"],
        ["EASY", "Transfer payments are excluded from GDP because they", ["do not correspond to current production", "are too small", "are taxed", "are paid abroad"], "A", "No output.", "Measurement"],
        ["MEDIUM", "The GDP deflator is", ["nominal GDP/real GDP × 100", "real GDP/nominal GDP", "CPI × 100", "GDP − GNP"], "A", "Definition.", "Measurement"],
        ["MEDIUM", "In an open economy, the current account balance equals", ["national saving minus investment", "government spending minus taxes", "exports plus imports", "consumption minus saving"], "A", "Identity.", "Open economy"],
        ["HARD", "GDP_MP 1000, NFIA −20, depreciation 80, indirect taxes 100 and subsidies 20 give national income of", ["820", "900", "1000", "980"], "A", "Step by step.", "Aggregates"],
        ["HARD", "Adding up value added at each stage of production avoids", ["double counting of intermediate goods", "inflation", "depreciation", "transfer payments"], "A", "Production method.", "Measurement"],
      ],
    },
    "Classical and Keynesian theories of output and employment": {
      lesson: [
        { id: "tab", type: "table", caption: "Two frameworks", headers: ["Feature", "Classical", "Keynesian"], rows: [["Say's law", "Supply creates its own demand", "Rejected: effective demand determines output"], ["Labour market", "Flexible wages: full employment", "Sticky money wages; involuntary unemployment"], ["Saving–investment", "Equalised by the interest rate", "Equalised by income changes"], ["Money", "Neutral; quantity theory MV = PY", "Affects interest and output via liquidity preference"], ["Aggregate supply", "Vertical", "Horizontal/upward-sloping below full employment"]] },
        { id: "ad", type: "text", heading: "Effective demand", body: "In the simple Keynesian model equilibrium output satisfies Y = C + I + G, where C = a + cY. Output adjusts to aggregate demand; an underemployment equilibrium is possible. The paradox of thrift: a rise in desired saving can lower income without raising total saving." },
      ],
      mcqs: [
        ["EASY", "Say's law states that", ["supply creates its own demand", "demand creates supply", "money is non-neutral", "savings exceed investment"], "A", "Classical.", "Classical"],
        ["EASY", "In the Keynesian model, output is determined by", ["effective demand", "the quantity of money only", "labour supply only", "the interest rate only"], "A", "Principle.", "Keynesian"],
        ["MEDIUM", "In classical theory saving and investment are equalised by", ["the rate of interest", "income", "the price level", "taxes"], "A", "Loanable funds.", "Classical"],
        ["MEDIUM", "The paradox of thrift says that greater desired saving may", ["reduce income without raising aggregate saving", "always raise investment", "cause inflation", "reduce interest to zero"], "A", "Keynes.", "Keynesian"],
        ["HARD", "The classical aggregate supply curve is", ["vertical at full-employment output", "horizontal", "downward sloping", "upward sloping indefinitely"], "A", "Flexible wages.", "Classical"],
        ["HARD", "Keynes explained involuntary unemployment mainly through", ["deficient effective demand with sticky wages", "voluntary leisure choice", "excess money supply", "technological shocks only"], "A", "Theory.", "Keynesian"],
      ],
    },
    "Theories of consumption": {
      lesson: [
        { id: "tab", type: "table", caption: "Hypotheses", headers: ["Theory", "Key idea"], rows: [["Absolute income (Keynes)", "C = a + cY; MPC between 0 and 1; APC falls as income rises"], ["Relative income (Duesenberry)", "Consumption depends on income relative to others (demonstration effect) and past peak income (ratchet effect)"], ["Life-cycle (Modigliani)", "Consumption smoothed over life from lifetime resources; saving hump in working years"], ["Permanent income (Friedman)", "C = k·Y_p; transitory income largely saved"], ["Random walk (Hall)", "With rational expectations, consumption follows a random walk: only surprises change it"]] },
        { id: "puz", type: "callout", variant: "note", body: "Kuznets found a constant long-run APC but falling short-run APC: the consumption puzzle reconciled by the life-cycle and permanent-income hypotheses." },
      ],
      mcqs: [
        ["EASY", "Keynes's absolute income hypothesis implies that the APC", ["falls as income rises", "is constant", "rises with income", "is zero"], "A", "a > 0.", "Absolute income"],
        ["EASY", "The ratchet effect is associated with", ["Duesenberry", "Friedman", "Modigliani", "Hall"], "A", "Relative income.", "Relative income"],
        ["MEDIUM", "Under the permanent income hypothesis, a one-time bonus is", ["mostly saved", "fully consumed", "taxed away", "ignored by savers"], "A", "Transitory.", "Permanent income"],
        ["MEDIUM", "The life-cycle hypothesis predicts saving is highest", ["during working years", "in retirement", "in childhood", "constant over life"], "A", "Hump.", "Life cycle"],
        ["HARD", "Hall's random walk result implies that changes in consumption are", ["unpredictable from past information", "fully predictable", "equal to income changes", "always positive"], "A", "Euler equation.", "Random walk"],
        ["HARD", "The Kuznets consumption puzzle contrasts", ["a stable long-run APC with a falling short-run APC", "rising MPC and falling APC", "saving and investment", "wages and prices"], "A", "Data.", "Puzzle"],
      ],
    },
    "Theories of investment: accelerator, Jorgenson and Tobin's q": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theory", "Investment depends on"], rows: [["Keynes: MEC", "Marginal efficiency of capital versus the interest rate"], ["Accelerator", "Changes in output: I = v·ΔY (v = capital–output ratio); flexible accelerator adjusts gradually"], ["Jorgenson neoclassical", "Gap between desired capital K* = αPY/c and actual capital; user cost c = p_K(r + δ − expected capital gain)"], ["Tobin's q", "q = market value of capital/replacement cost; invest if q > 1"]] },
      ],
      mcqs: [
        ["EASY", "The accelerator links investment to", ["changes in output", "the level of interest only", "government spending", "exports"], "A", "I = vΔY.", "Accelerator"],
        ["EASY", "Firms invest when Tobin's q is", ["greater than 1", "less than 1", "zero", "negative"], "A", "Market value exceeds cost.", "Tobin's q"],
        ["MEDIUM", "With a capital–output ratio of 3 and an output rise of 50, accelerator investment is", ["150", "50", "16.7", "53"], "A", "3 × 50.", "Accelerator"],
        ["MEDIUM", "Jorgenson's user cost of capital includes", ["interest and depreciation net of capital gains", "only wages", "only taxes on output", "dividends only"], "A", "Rental cost.", "Jorgenson"],
        ["HARD", "Keynes's marginal efficiency of capital is the", ["discount rate equating expected returns to supply price", "real wage", "average return on bonds", "inflation rate"], "A", "Internal rate.", "MEC"],
        ["HARD", "The flexible accelerator assumes that firms", ["close only part of the gap between desired and actual capital each period", "adjust capital instantly", "never invest", "invest only in inventories"], "A", "Partial adjustment.", "Accelerator"],
      ],
    },
    "Multipliers and Keynesian stabilisation policy": {
      lesson: [
        { id: "f", type: "formula", label: "Multipliers", expression: "simple: k = 1/(1 − c) = 1/MPS;  with proportional tax t: 1/(1 − c(1 − t));  open economy: 1/(1 − c + m);  tax multiplier: −c/(1 − c);  balanced-budget multiplier = 1" },
        { id: "txt", type: "text", heading: "Stabilisation", body: "Autonomous spending changes are multiplied through successive rounds of consumption. Interaction of the multiplier and accelerator (Samuelson) can generate cycles. Keynesian stabilisation uses countercyclical fiscal policy; automatic stabilisers (progressive taxes, unemployment benefits) reduce the multiplier and damp fluctuations." },
        { id: "ex", type: "example", title: "Tax-adjusted multiplier", question: "c = 0.8, t = 0.25.", steps: ["1/(1 − 0.8 × 0.75) = 1/0.4"], answer: "2.5" },
      ],
      mcqs: [
        ["EASY", "With MPC = 0.8 the simple multiplier is", ["5", "0.8", "1.25", "8"], "A", "1/0.2.", "Multiplier"],
        ["EASY", "The balanced-budget multiplier in the simple model equals", ["1", "0", "5", "c"], "A", "Haavelmo.", "Multiplier"],
        ["MEDIUM", "With c = 0.8 and a proportional tax of 25%, the multiplier is", ["2.5", "5", "4", "1.25"], "A", "1/(1 − 0.6).", "Multiplier"],
        ["MEDIUM", "The lump-sum tax multiplier with c = 0.75 is", ["−3", "−4", "4", "−0.75"], "A", "−c/(1 − c).", "Multiplier"],
        ["HARD", "Automatic stabilisers work by", ["reducing the size of the multiplier", "raising the MPC", "fixing exchange rates", "raising money supply automatically"], "A", "Leakages rise with income.", "Stabilisation"],
        ["HARD", "Samuelson's multiplier–accelerator model shows that", ["their interaction can generate business cycles", "output is always stable", "money is neutral", "prices are flexible"], "A", "Second-order difference equation.", "Stabilisation"],
      ],
    },
    "Demand for money, liquidity preference and the liquidity trap": {
      lesson: [
        { id: "txt", type: "text", heading: "Theories", body: "Quantity theory (Fisher MV = PT; Cambridge M = kPY) treats money demand as proportional to nominal income. Keynes's liquidity preference adds transactions, precautionary and speculative motives: L = L₁(Y) + L₂(i), with speculative demand inversely related to interest. At very low interest rates everyone expects rates to rise, money demand becomes perfectly elastic (liquidity trap) and monetary policy cannot lower rates further. Baumol–Tobin inventory model: transactions demand ∝ √(bY/2i). Tobin's portfolio theory explains speculative demand by risk aversion. Friedman's restatement treats money as an asset with demand stable in permanent income." },
        { id: "ex", type: "example", title: "Baumol–Tobin", question: "Doubling income in the inventory model.", steps: ["M ∝ √Y"], answer: "Money demand rises by a factor √2 (economies of scale)" },
      ],
      mcqs: [
        ["EASY", "Keynes's three motives for holding money are transactions, precautionary and", ["speculative", "investment", "consumption", "export"], "A", "Liquidity preference.", "Liquidity preference"],
        ["EASY", "In a liquidity trap, money demand is", ["perfectly interest-elastic", "perfectly inelastic", "zero", "proportional to income only"], "A", "Horizontal LM.", "Liquidity trap"],
        ["MEDIUM", "The Cambridge cash-balance equation is", ["M = kPY", "MV = PT", "i = r + π", "Y = C + I"], "A", "Marshall, Pigou.", "Quantity theory"],
        ["MEDIUM", "Speculative demand for money is", ["inversely related to the interest rate", "directly related to the interest rate", "independent of interest", "a function of prices only"], "A", "Bond price expectations.", "Liquidity preference"],
        ["HARD", "In the Baumol–Tobin model, doubling income raises transactions demand by a factor of", ["√2", "2", "4", "1"], "A", "Square-root rule.", "Baumol–Tobin"],
        ["HARD", "In a liquidity trap, expansionary monetary policy is", ["ineffective in lowering interest rates", "most effective", "inflationary only", "contractionary"], "A", "Keynes.", "Liquidity trap"],
      ],
    },
    "Money supply and the money multiplier": {
      lesson: [
        { id: "txt", type: "text", heading: "Components", body: "In India, M1 = currency with the public + demand deposits + other deposits with the RBI; M3 (broad money) = M1 + time deposits of banks. Reserve money (high-powered money, M0) = currency in circulation + bankers' deposits with the RBI + other deposits with the RBI. Banks create deposits by lending, limited by the reserve ratio and the public's currency holding." },
        { id: "f", type: "formula", label: "Money multiplier", expression: "m = M/H = (1 + cu)/(cu + rr);  simple deposit multiplier = 1/rr" },
        { id: "ex", type: "example", title: "Multiplier", question: "Currency–deposit ratio 0.2, reserve ratio 0.1.", steps: ["(1.2)/(0.3)"], answer: "m = 4" },
      ],
      mcqs: [
        ["EASY", "High-powered money is also called", ["reserve money", "broad money", "near money", "M3"], "A", "Base money.", "Components"],
        ["EASY", "With a reserve ratio of 10% and no currency drain, the deposit multiplier is", ["10", "1", "0.1", "100"], "A", "1/rr.", "Multiplier"],
        ["MEDIUM", "With cu = 0.2 and rr = 0.1, the money multiplier is", ["4", "10", "3", "12"], "A", "(1 + cu)/(cu + rr).", "Multiplier"],
        ["MEDIUM", "Broad money M3 equals M1 plus", ["time deposits with banks", "post office savings only", "reserve money", "currency only"], "A", "RBI definition.", "Components"],
        ["HARD", "A rise in the public's currency–deposit ratio", ["reduces the money multiplier", "raises the multiplier", "has no effect", "raises reserve money"], "A", "Leakage.", "Multiplier"],
        ["HARD", "Banks create money mainly by", ["making loans that create deposits", "printing currency", "buying gold", "paying taxes"], "A", "Credit creation.", "Components"],
      ],
    },
    "Interest rate determination": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theory", "Interest rate set by"], rows: [["Classical", "Saving (supply) and investment (demand) of real capital"], ["Loanable funds", "Supply (saving, dishoarding, new money) and demand (investment, hoarding) for funds"], ["Keynesian liquidity preference", "Money demand and money supply"], ["Hicks–Hansen (IS–LM)", "Joint goods and money market equilibrium"]] },
        { id: "f", type: "formula", label: "Fisher equation and term structure", expression: "i ≈ r + π^e;  expectations theory: long rate ≈ average of expected short rates" },
      ],
      mcqs: [
        ["EASY", "The Fisher equation links the nominal interest rate to", ["the real rate plus expected inflation", "the money supply only", "the exchange rate", "GDP"], "A", "i = r + π^e.", "Fisher"],
        ["EASY", "In Keynes's theory the interest rate is determined by", ["money demand and supply", "saving and investment", "exports and imports", "taxes"], "A", "Liquidity preference.", "Theories"],
        ["MEDIUM", "If the nominal rate is 9% and expected inflation 5%, the real rate is about", ["4%", "14%", "1.8%", "9%"], "A", "9 − 5.", "Fisher"],
        ["MEDIUM", "The loanable funds theory includes, besides saving and investment,", ["hoarding, dishoarding and new money", "only exports", "only taxes", "wages"], "A", "Robertson, Ohlin.", "Theories"],
        ["HARD", "Under the expectations theory, an upward-sloping yield curve indicates", ["expected rises in short-term rates", "expected falls in rates", "no expectations", "constant inflation"], "A", "Term structure.", "Term structure"],
        ["HARD", "The IS–LM approach determines the interest rate", ["jointly with income", "independently of income", "only from saving", "only from money supply"], "A", "Simultaneous.", "Theories"],
      ],
    },
    "Central banking and monetary policy instruments": {
      lesson: [
        { id: "obj", type: "text", heading: "Objectives", body: "Central banks issue currency, act as bankers to government and banks, are lenders of last resort and regulate the financial system. Objectives: price stability (inflation targeting), growth, financial stability and exchange rate stability. Policy faces lags and the time-inconsistency problem, addressed by independence and rules (e.g. the Taylor rule)." },
        { id: "tab", type: "table", caption: "Instruments", headers: ["Type", "Instruments"], rows: [["Quantitative (indirect)", "Policy (repo) rate, open market operations, standing facilities, cash reserve ratio, statutory liquidity ratio"], ["Direct / selective", "Margin requirements, credit ceilings, directed lending, moral suasion"], ["Prudential regulation", "Capital adequacy (Basel norms), liquidity coverage ratio, leverage ratio, provisioning"], ["Unconventional", "Quantitative easing (large-scale asset purchases), forward guidance, negative rates"]] },
      ],
      mcqs: [
        ["EASY", "Buying government securities in the open market", ["increases money supply", "reduces money supply", "has no effect", "raises CRR"], "A", "OMO.", "Instruments"],
        ["EASY", "The central bank acting as lender of last resort provides", ["emergency liquidity to banks", "loans to households", "taxes", "foreign aid"], "A", "Function.", "Objectives"],
        ["MEDIUM", "Raising the cash reserve ratio", ["reduces banks' lending capacity", "increases the money multiplier", "lowers interest rates", "increases government spending"], "A", "Reserves.", "Instruments"],
        ["MEDIUM", "Quantitative easing involves", ["large-scale asset purchases when policy rates are near zero", "raising the repo rate", "printing currency notes for consumers", "raising reserve ratios"], "A", "Unconventional.", "QE"],
        ["HARD", "Basel norms primarily set", ["capital adequacy requirements for banks", "exchange rates", "tax rates", "wage rates"], "A", "Prudential.", "Regulation"],
        ["HARD", "Central bank independence is advocated mainly to overcome", ["the time-inconsistency of discretionary policy", "the liquidity trap", "Say's law", "fiscal surpluses"], "A", "Kydland–Prescott.", "Objectives"],
      ],
    },
    "Commercial banks, NBFIs and capital market regulation": {
      lesson: [
        { id: "txt", type: "text", heading: "Institutions", body: "Commercial banks accept deposits, lend, provide payments and create credit; they perform maturity transformation and are exposed to liquidity, credit and interest-rate risk. Non-banking financial institutions (NBFCs, insurance companies, mutual funds, pension funds, development finance institutions) intermediate funds without demand deposits. Capital markets comprise primary (new issues) and secondary (stock exchanges) markets for equity and debt. In India, SEBI regulates securities markets, protects investors and supervises intermediaries; RBI regulates banks and NBFCs; IRDAI and PFRDA regulate insurance and pensions." },
      ],
      mcqs: [
        ["EASY", "SEBI regulates", ["securities markets in India", "commercial bank interest rates", "insurance companies", "income tax"], "A", "Regulator.", "Regulation"],
        ["EASY", "New shares are issued in the", ["primary market", "secondary market", "money market", "foreign exchange market"], "A", "IPO.", "Capital market"],
        ["MEDIUM", "Banks are vulnerable to runs because they", ["fund long-term loans with short-term deposits", "hold only gold", "have no capital", "do not lend"], "A", "Maturity transformation.", "Banks"],
        ["MEDIUM", "NBFCs differ from banks mainly in that they", ["cannot accept demand deposits", "cannot lend", "are unregulated entirely", "issue currency"], "A", "Definition.", "NBFIs"],
        ["HARD", "Insurance companies in India are regulated by", ["IRDAI", "SEBI", "NABARD", "PFRDA"], "A", "Regulator.", "Regulation"],
        ["HARD", "Secondary markets mainly provide", ["liquidity for existing securities", "new capital to firms directly", "deposit insurance", "tax revenue"], "A", "Function.", "Capital market"],
      ],
    },
    "Inflation and the expectations-augmented Phillips curve": {
      lesson: [
        { id: "txt", type: "text", heading: "Inflation", body: "Demand-pull inflation arises from excess aggregate demand; cost-push from supply shocks and wage or profit push; structural inflation (Latin American school) from sectoral bottlenecks. Quantity theory: π ≈ growth of M − growth of Y (constant V). Costs of inflation include menu and shoe-leather costs, redistribution and uncertainty." },
        { id: "f", type: "formula", label: "Phillips curves", expression: "original: wage inflation falls as unemployment rises;  expectations-augmented: π = π^e − β(u − u_n)" },
        { id: "pc", type: "text", heading: "Friedman–Phelps", body: "With adaptive expectations, a lower unemployment rate can only be held temporarily; as expectations catch up the short-run curve shifts up. The long-run Phillips curve is vertical at the natural rate (NAIRU). Stagflation in the 1970s supported this critique." },
      ],
      mcqs: [
        ["EASY", "The original Phillips curve shows a trade-off between", ["inflation and unemployment", "output and interest", "saving and investment", "exports and imports"], "A", "Phillips 1958.", "Phillips curve"],
        ["EASY", "Inflation caused by rising costs of inputs is", ["cost-push inflation", "demand-pull inflation", "deflation", "disinflation"], "A", "Supply side.", "Inflation"],
        ["MEDIUM", "The long-run expectations-augmented Phillips curve is", ["vertical at the natural rate", "horizontal", "downward sloping", "upward sloping"], "A", "Friedman–Phelps.", "Phillips curve"],
        ["MEDIUM", "If money grows 8%, output 3% and velocity is constant, inflation is about", ["5%", "11%", "3%", "8%"], "A", "Quantity theory.", "Inflation"],
        ["HARD", "With π = π^e − 0.5(u − 5), π^e = 4% and u = 7%, inflation is", ["3%", "5%", "4%", "2%"], "A", "4 − 1.", "Phillips curve"],
        ["HARD", "Stagflation in the 1970s challenged the", ["stable original Phillips curve", "quantity theory", "IS–LM model's existence", "life-cycle hypothesis"], "A", "Both high.", "Phillips curve"],
      ],
    },
    "Adaptive and rational expectations": {
      lesson: [
        { id: "f", type: "formula", label: "Adaptive expectations", expression: "π^e_t = π^e_{t−1} + λ(π_{t−1} − π^e_{t−1}),  0 < λ ≤ 1" },
        { id: "txt", type: "text", heading: "Rational expectations", body: "Muth and Lucas proposed that agents use all available information and the true model, so forecast errors are random with zero mean. Implications: policy ineffectiveness proposition (Sargent–Wallace) — anticipated monetary policy cannot affect real output; only surprises matter. The Lucas critique: parameters estimated under one policy regime change when policy changes. Critics point to information costs, learning and sticky prices (New Keynesian models keep rational expectations with nominal rigidities)." },
        { id: "ex", type: "example", title: "Adaptive updating", question: "π^e = 4%, actual π = 8%, λ = 0.5.", steps: ["4 + 0.5(8 − 4)"], answer: "New expectation 6%" },
      ],
      mcqs: [
        ["EASY", "Adaptive expectations form forecasts from", ["past values and past errors", "all available information and the true model", "random guesses", "government announcements only"], "A", "Backward-looking.", "Adaptive"],
        ["EASY", "Rational expectations imply forecast errors are", ["random with zero mean", "systematically positive", "always zero", "growing over time"], "A", "No systematic error.", "Rational"],
        ["MEDIUM", "With π^e = 4%, actual 8% and λ = 0.5, the updated expectation is", ["6%", "8%", "4%", "2%"], "A", "Formula.", "Adaptive"],
        ["MEDIUM", "The policy ineffectiveness proposition is due to", ["Sargent and Wallace", "Keynes", "Phillips", "Duesenberry"], "A", "New classical.", "Rational"],
        ["HARD", "The Lucas critique argues that", ["econometric relations change when policy regimes change", "money is always neutral", "expectations are adaptive", "fiscal policy is ineffective"], "A", "Structural parameters.", "Lucas critique"],
        ["HARD", "New Keynesian models combine rational expectations with", ["nominal rigidities", "perfectly flexible prices", "adaptive expectations only", "no money"], "A", "Sticky prices.", "Rational"],
      ],
    },
    "Real business cycles": {
      lesson: [
        { id: "txt", type: "text", heading: "RBC theory", body: "Kydland and Prescott's real business cycle theory explains fluctuations as efficient responses of optimising agents to real shocks, mainly technology (total factor productivity, measured by the Solow residual). Intertemporal substitution of labour makes employment vary; money is neutral and cycles do not call for stabilisation. Models are calibrated rather than estimated. Critics question large technology shocks, procyclical productivity explained by labour hoarding, and the neglect of money and involuntary unemployment." },
      ],
      mcqs: [
        ["EASY", "RBC theory attributes cycles mainly to", ["technology shocks", "monetary shocks", "animal spirits", "wage rigidity"], "A", "Real shocks.", "RBC"],
        ["EASY", "Real business cycle theory is associated with", ["Kydland and Prescott", "Keynes and Hicks", "Phillips and Lipsey", "Harrod and Domar"], "A", "1982.", "RBC"],
        ["MEDIUM", "In RBC models employment fluctuates because of", ["intertemporal substitution of labour", "sticky wages", "liquidity traps", "price controls"], "A", "Optimising labour supply.", "RBC"],
        ["MEDIUM", "In RBC theory money is", ["neutral", "the main source of cycles", "the cause of unemployment", "irrelevant to prices"], "A", "Real factors.", "RBC"],
        ["HARD", "Technology shocks in RBC models are measured by the", ["Solow residual", "Phillips curve", "money multiplier", "Gini coefficient"], "A", "TFP.", "RBC"],
        ["HARD", "A common critique of RBC is that procyclical productivity may reflect", ["labour hoarding", "rational expectations", "Ricardian equivalence", "Say's law"], "A", "Measured TFP.", "RBC"],
      ],
    },
    "IS–LM model and policy efficacy": {
      lesson: [
        { id: "txt", type: "text", heading: "The model", body: "IS: combinations of income and interest where the goods market clears (downward sloping because lower interest raises investment). LM: combinations where the money market clears, M/P = L(Y, i) (upward sloping). Fiscal expansion shifts IS right; monetary expansion shifts LM right. Crowding out: fiscal expansion raises interest and reduces private investment." },
        { id: "tab", type: "table", caption: "Policy efficacy", headers: ["Case", "Result"], rows: [["Vertical LM (classical, money demand interest-inelastic)", "Fiscal policy ineffective (full crowding out); monetary policy powerful"], ["Horizontal LM (liquidity trap)", "Monetary policy ineffective; fiscal policy fully effective"], ["Vertical IS (investment interest-inelastic)", "Monetary policy ineffective"], ["Flat IS", "Monetary policy very effective"]] },
        { id: "ex", type: "example", title: "Equilibrium", question: "C = 100 + 0.8Y, I = 200 − 10i, G = 100; money demand 0.2Y − 10i = M/P = 300.", steps: ["IS: Y = 2000 − 50i", "LM: i = 0.02Y − 30", "Y = 2000 − Y + 1500 → Y = 1750"], answer: "Y = 1750, i = 5" },
      ],
      mcqs: [
        ["EASY", "The IS curve shows equilibrium in the", ["goods market", "money market", "labour market", "foreign exchange market"], "A", "Investment–saving.", "IS–LM"],
        ["EASY", "An increase in money supply shifts the LM curve", ["to the right", "to the left", "vertically up", "not at all"], "A", "Lower interest at each Y.", "IS–LM"],
        ["MEDIUM", "With a vertical LM curve, fiscal policy", ["is completely crowded out", "is fully effective", "lowers interest", "shifts LM"], "A", "Classical case.", "Policy efficacy"],
        ["MEDIUM", "In a liquidity trap, the most effective policy is", ["fiscal policy", "monetary policy", "neither", "exchange controls"], "A", "Flat LM.", "Policy efficacy"],
        ["HARD", "For C = 100 + 0.8Y, I = 200 − 10i, G = 100 and 0.2Y − 10i = 300, equilibrium income is", ["1750", "2000", "1500", "1250"], "A", "Solve jointly.", "IS–LM"],
        ["HARD", "In that model the equilibrium interest rate is", ["5", "10", "2.5", "0"], "A", "0.02 × 1750 − 30.", "IS–LM"],
      ],
    },
    "Mundell–Fleming model and the impossible trinity": {
      lesson: [
        { id: "txt", type: "text", heading: "Mundell–Fleming", body: "The open-economy IS–LM with perfect capital mobility (i = i*). Under flexible exchange rates, monetary policy is effective (depreciation boosts net exports) while fiscal policy is ineffective (appreciation crowds out net exports). Under fixed exchange rates, fiscal policy is effective while monetary policy is ineffective because the central bank must reverse money supply changes to defend the peg." },
        { id: "tri", type: "text", heading: "Impossible trinity", body: "A country cannot simultaneously have a fixed exchange rate, free capital mobility and an independent monetary policy; it must give up one. Examples: euro area members (fixed rate + mobility, no independent policy), China historically (capital controls), USA (floating)." },
      ],
      mcqs: [
        ["EASY", "The impossible trinity says a country cannot have all of", ["fixed exchange rate, free capital flows and independent monetary policy", "growth, equity and stability", "low inflation, low unemployment and growth", "tariffs, quotas and subsidies"], "A", "Trilemma.", "Trinity"],
        ["EASY", "Mundell–Fleming is an open-economy version of", ["IS–LM", "Solow model", "Harrod–Domar", "Heckscher–Ohlin"], "A", "Extension.", "Mundell–Fleming"],
        ["MEDIUM", "With flexible exchange rates and perfect capital mobility, fiscal expansion", ["is ineffective because the currency appreciates", "raises output strongly", "depreciates the currency", "lowers interest rates"], "A", "Crowding out of NX.", "Mundell–Fleming"],
        ["MEDIUM", "With fixed exchange rates and perfect capital mobility, monetary policy is", ["ineffective", "very effective", "inflationary only", "contractionary"], "A", "Defending the peg.", "Mundell–Fleming"],
        ["HARD", "Euro area member countries gave up", ["independent monetary policy", "capital mobility", "fixed exchange rates among members", "fiscal policy entirely"], "A", "Trilemma choice.", "Trinity"],
        ["HARD", "Under flexible rates, monetary expansion raises output mainly through", ["depreciation and higher net exports", "lower government spending", "higher interest rates", "appreciation"], "A", "Exchange-rate channel.", "Mundell–Fleming"],
      ],
    },
  },

  "International Economics": {
    "Classical and Heckscher–Ohlin theories of trade": {
      lesson: [
        { id: "tab", type: "table", caption: "Theories", headers: ["Theory", "Basis of trade"], rows: [["Absolute advantage (Smith)", "Lower absolute labour cost"], ["Comparative advantage (Ricardo)", "Lower opportunity cost; gains even without absolute advantage"], ["Heckscher–Ohlin", "Countries export goods intensive in their abundant factor"], ["Stolper–Samuelson", "A rise in a good's price raises the real return of the factor used intensively in it"], ["Factor price equalisation", "Trade tends to equalise factor prices"], ["Rybczynski", "More of one factor raises output of the good using it intensively and reduces the other"], ["Leontief paradox", "US imports were more capital-intensive than exports"]] },
        { id: "ex", type: "example", title: "Comparative advantage", question: "Labour hours per unit: India cloth 2, wine 4; UK cloth 3, wine 3.", steps: ["India: 1 wine costs 2 cloth; UK: 1 wine costs 1 cloth"], answer: "India exports cloth, UK exports wine" },
      ],
      mcqs: [
        ["EASY", "Comparative advantage is based on differences in", ["opportunity costs", "absolute costs only", "exchange rates", "tariffs"], "A", "Ricardo.", "Ricardo"],
        ["EASY", "Heckscher–Ohlin predicts that a labour-abundant country exports", ["labour-intensive goods", "capital-intensive goods", "nothing", "only services"], "A", "Factor proportions.", "Heckscher–Ohlin"],
        ["MEDIUM", "India needs 2 hours for cloth and 4 for wine; UK 3 and 3. India should export", ["cloth", "wine", "both", "neither"], "A", "Lower opportunity cost.", "Ricardo"],
        ["MEDIUM", "The Leontief paradox found that US exports were", ["more labour-intensive than imports", "more capital-intensive", "identical to imports", "only agricultural"], "A", "1953 test.", "Heckscher–Ohlin"],
        ["HARD", "The Stolper–Samuelson theorem links", ["product prices to real factor returns", "factor endowments to outputs", "tariffs to exchange rates", "money to prices"], "A", "Magnification.", "Theorems"],
        ["HARD", "The Rybczynski theorem states that an increase in one factor endowment at constant prices", ["raises output of the good using it intensively and lowers the other", "raises both outputs equally", "raises factor prices", "has no effect"], "A", "Output effect.", "Theorems"],
      ],
    },
    "Trade under imperfect competition and gains from trade": {
      lesson: [
        { id: "txt", type: "text", heading: "New trade theory", body: "Krugman's new trade theory explains intra-industry trade between similar countries through economies of scale and product differentiation (love of variety). Reciprocal dumping (Brander–Krugman) explains two-way trade in identical goods under oligopoly. Strategic trade policy (Brander–Spencer) argues subsidies can shift oligopoly profits to domestic firms. New new trade theory (Melitz) stresses firm heterogeneity: only productive firms export. Gains from trade include specialisation, consumption beyond the production possibility frontier, scale economies, variety and pro-competitive effects. The Grubel–Lloyd index measures intra-industry trade: 1 − |X − M|/(X + M)." },
        { id: "ex", type: "example", title: "Grubel–Lloyd", question: "Exports 60, imports 40 in an industry.", steps: ["1 − 20/100"], answer: "0.8" },
      ],
      mcqs: [
        ["EASY", "Intra-industry trade is explained mainly by", ["economies of scale and product differentiation", "factor endowments only", "absolute advantage", "tariffs"], "A", "Krugman.", "New trade theory"],
        ["EASY", "Gains from trade allow consumption", ["beyond the domestic production possibility frontier", "only at autarky levels", "below autarky", "of fewer goods"], "A", "Specialisation.", "Gains"],
        ["MEDIUM", "Exports of 60 and imports of 40 in an industry give a Grubel–Lloyd index of", ["0.8", "0.2", "0.6", "1.5"], "A", "Formula.", "Measurement"],
        ["MEDIUM", "Strategic trade policy is associated with", ["Brander and Spencer", "Ricardo", "Heckscher", "Prebisch"], "A", "Profit shifting.", "Strategic trade"],
        ["HARD", "Melitz's model emphasises that", ["only the most productive firms export", "all firms export equally", "countries trade only raw materials", "trade lowers productivity"], "A", "Firm heterogeneity.", "New trade theory"],
        ["HARD", "Reciprocal dumping explains", ["two-way trade in identical products under oligopoly", "trade between unequal countries only", "inter-industry trade", "barter"], "A", "Brander–Krugman.", "Imperfect competition"],
      ],
    },
    "Terms of trade and the trade multiplier": {
      lesson: [
        { id: "f", type: "formula", label: "Measures", expression: "net barter ToT = (P_x/P_m) × 100;  income ToT = (P_x/P_m) × Q_x;  single factoral = (P_x/P_m) × Z_x;  foreign trade multiplier k = 1/(s + m)" },
        { id: "txt", type: "text", heading: "Issues", body: "The Prebisch–Singer hypothesis argues that the terms of trade of primary-commodity exporters tend to decline secularly. Immiserising growth (Bhagwati): export-biased growth can worsen terms of trade so much that welfare falls. In the open-economy multiplier, imports are a leakage, so the multiplier is smaller than in a closed economy; foreign repercussions raise it slightly." },
        { id: "ex", type: "example", title: "Trade multiplier", question: "MPS = 0.2, MPM = 0.05.", steps: ["1/(0.25)"], answer: "k = 4" },
      ],
      mcqs: [
        ["EASY", "Net barter terms of trade are", ["the ratio of export prices to import prices", "exports minus imports", "the exchange rate", "the tariff rate"], "A", "Definition.", "Terms of trade"],
        ["EASY", "An improvement in terms of trade means", ["export prices rise relative to import prices", "imports become dearer", "exports fall", "the currency depreciates always"], "A", "More imports per export.", "Terms of trade"],
        ["MEDIUM", "With MPS = 0.2 and MPM = 0.05, the foreign trade multiplier is", ["4", "5", "20", "0.25"], "A", "1/(s + m).", "Multiplier"],
        ["MEDIUM", "The Prebisch–Singer hypothesis predicts a long-run decline in", ["terms of trade of primary exporters", "world trade", "industrial prices", "tariffs"], "A", "Structuralism.", "Terms of trade"],
        ["HARD", "Immiserising growth was analysed by", ["Jagdish Bhagwati", "Paul Krugman", "David Ricardo", "Raul Prebisch"], "A", "1958.", "Terms of trade"],
        ["HARD", "Income terms of trade multiply the net barter terms by", ["export volume", "import volume", "productivity", "population"], "A", "Capacity to import.", "Terms of trade"],
      ],
    },
    "Tariffs and non-tariff barriers": {
      lesson: [
        { id: "txt", type: "text", heading: "Effects of a tariff (small country)", body: "A tariff raises the domestic price by the tariff, increases domestic production (protection effect), reduces consumption, cuts imports and raises revenue. Welfare loss = production distortion + consumption distortion (the two deadweight triangles). A large country can improve its terms of trade with an optimal tariff = 1/(foreign export supply elasticity). Effective rate of protection = (V' − V)/V on value added: ERP = (t_f − a·t_i)/(1 − a)." },
        { id: "ntb", type: "table", caption: "Non-tariff barriers", headers: ["Barrier", "Note"], rows: [["Import quota", "Quantity limit; quota rents"], ["Voluntary export restraint", "Rents accrue to exporters"], ["Subsidies", "Export and production subsidies"], ["Technical/SPS standards", "Health, safety, labelling rules"], ["Local content, licensing", "Administrative barriers"]] },
        { id: "ex", type: "example", title: "Effective protection", question: "Final good tariff 20%, input share 0.5, input tariff 10%.", steps: ["(0.20 − 0.5 × 0.10)/(1 − 0.5)"], answer: "ERP = 30%" },
      ],
      mcqs: [
        ["EASY", "A tariff on imports raises", ["domestic price and domestic production", "imports", "consumption", "export subsidies"], "A", "Protection effect.", "Tariffs"],
        ["EASY", "Under a voluntary export restraint, quota rents go to", ["foreign exporters", "the importing government", "domestic consumers", "nobody"], "A", "VER.", "NTBs"],
        ["MEDIUM", "The deadweight loss of a tariff consists of", ["production and consumption distortions", "tariff revenue", "producer surplus gain", "terms of trade gain"], "A", "Triangles.", "Tariffs"],
        ["MEDIUM", "A large country may gain from a tariff through", ["improved terms of trade", "higher domestic prices only", "more imports", "lower revenue"], "A", "Optimal tariff.", "Tariffs"],
        ["HARD", "With a 20% final tariff, input share 0.5 and 10% input tariff, the effective rate of protection is", ["30%", "20%", "15%", "10%"], "A", "Formula.", "Effective protection"],
        ["HARD", "The optimal tariff for a large country equals", ["the reciprocal of the foreign export supply elasticity", "zero", "the import demand elasticity", "100%"], "A", "Formula.", "Tariffs"],
      ],
    },
    "Dumping, GATT, WTO and regional trade blocs": {
      lesson: [
        { id: "dump", type: "text", heading: "Dumping", body: "Dumping is selling abroad below the home-market price (or below cost). Types: sporadic, predatory and persistent (international price discrimination). WTO rules permit anti-dumping duties when dumping causes material injury to the domestic industry; countervailing duties counter subsidies; safeguards allow temporary protection against import surges." },
        { id: "wto", type: "table", caption: "Multilateral and regional", headers: ["Institution", "Features"], rows: [["GATT (1947)", "Tariff reduction rounds; MFN and national treatment"], ["Uruguay Round → WTO (1995)", "Covers goods, services (GATS), intellectual property (TRIPS), investment (TRIMs), Agreement on Agriculture; dispute settlement"], ["Agriculture boxes", "Amber (trade-distorting), blue, green (minimal distortion)"], ["Regional blocs", "FTA, customs union (common external tariff), common market, economic union: e.g. EU, ASEAN, SAFTA, USMCA"], ["Viner", "Trade creation versus trade diversion in customs unions"]] },
      ],
      mcqs: [
        ["EASY", "Dumping means selling abroad at a price", ["below the home-market price", "above cost always", "equal to world price", "fixed by the WTO"], "A", "Definition.", "Dumping"],
        ["EASY", "The WTO was established in", ["1995", "1947", "1985", "2001"], "A", "Marrakesh.", "WTO"],
        ["MEDIUM", "The MFN principle requires", ["equal treatment of all WTO members", "preference for the poorest countries only", "zero tariffs", "free migration"], "A", "Non-discrimination.", "GATT"],
        ["MEDIUM", "A customs union differs from a free trade area by having", ["a common external tariff", "no internal trade", "a single currency necessarily", "free labour mobility"], "A", "Integration stages.", "Regional blocs"],
        ["HARD", "Viner showed that a customs union may reduce welfare through", ["trade diversion", "trade creation", "economies of scale", "lower tariffs"], "A", "Shift to costlier partner.", "Regional blocs"],
        ["HARD", "Intellectual property is covered under the WTO by", ["TRIPS", "GATS", "TRIMs", "AoA"], "A", "Agreement.", "WTO"],
      ],
    },
    "Balance of payments and adjustment mechanisms": {
      lesson: [
        { id: "txt", type: "text", heading: "Composition", body: "The current account records trade in goods and services, primary income and secondary income (transfers). The capital and financial account records FDI, portfolio investment, loans and changes in reserves. The BoP always balances in accounting terms; a deficit or surplus refers to autonomous transactions, settled by accommodating (reserve) flows." },
        { id: "tab", type: "table", caption: "Adjustment approaches", headers: ["Approach", "Mechanism"], rows: [["Price-specie flow (Hume)", "Gold flows change price levels"], ["Elasticity approach", "Devaluation improves trade balance if Marshall–Lerner holds: |e_x| + |e_m| > 1; J-curve"], ["Absorption approach", "B = Y − A: improvement needs output rise or absorption cut"], ["Monetary approach", "BoP reflects money market disequilibrium"], ["Income approach", "Foreign trade multiplier"]] },
      ],
      mcqs: [
        ["EASY", "Trade in goods and services is recorded in the", ["current account", "capital account", "financial account", "reserve account only"], "A", "Composition.", "Composition"],
        ["EASY", "Foreign direct investment appears in the", ["financial account", "current account", "trade balance", "secondary income"], "A", "Composition.", "Composition"],
        ["MEDIUM", "The Marshall–Lerner condition requires that the sum of export and import demand elasticities", ["exceeds 1", "is less than 1", "equals 0", "is negative"], "A", "Devaluation works.", "Elasticity approach"],
        ["MEDIUM", "The J-curve shows that after devaluation the trade balance", ["first worsens then improves", "improves immediately", "never changes", "worsens permanently"], "A", "Lags.", "Elasticity approach"],
        ["HARD", "The absorption approach states the trade balance equals", ["income minus absorption", "exports plus imports", "saving plus investment", "money supply minus demand"], "A", "B = Y − A.", "Absorption"],
        ["HARD", "The monetary approach treats a BoP deficit as reflecting", ["excess supply of money", "excess demand for goods only", "high tariffs", "low productivity"], "A", "Johnson, Mundell.", "Monetary approach"],
      ],
    },
    "Foreign exchange market and exchange rate determination": {
      lesson: [
        { id: "f", type: "formula", label: "Parity conditions", expression: "absolute PPP: e = P/P*;  relative PPP: %Δe ≈ π − π*;  covered interest parity: (F − S)/S ≈ i − i*;  uncovered: expected depreciation ≈ i − i*" },
        { id: "txt", type: "text", heading: "Market and theories", body: "The forex market has spot and forward segments; participants include exporters, importers, banks, arbitrageurs, hedgers and speculators. Arbitrage (two-point, triangular) removes cross-rate inconsistencies. Exchange rate theories: PPP, balance of payments (flow) approach, monetary approach, asset-market and portfolio-balance approaches, and Dornbusch's overshooting model (sticky prices make the exchange rate overshoot after a monetary shock). Regimes: fixed, floating, managed float, crawling peg, currency board." },
        { id: "ex", type: "example", title: "Relative PPP", question: "India inflation 6%, US inflation 2%.", steps: ["π − π* = 4%"], answer: "Rupee expected to depreciate about 4% per year" },
      ],
      mcqs: [
        ["EASY", "Purchasing power parity relates exchange rates to", ["relative price levels", "interest rates only", "tariffs", "population"], "A", "Law of one price.", "PPP"],
        ["EASY", "Buying a currency where it is cheap and selling where it is dear is", ["arbitrage", "hedging", "dumping", "speculation always"], "A", "Definition.", "Arbitrage"],
        ["MEDIUM", "With domestic inflation 6% and foreign 2%, relative PPP predicts the home currency", ["depreciates by about 4%", "appreciates by 4%", "is unchanged", "depreciates by 8%"], "A", "Inflation differential.", "PPP"],
        ["MEDIUM", "Covered interest parity links the forward premium to", ["the interest rate differential", "inflation only", "GDP growth", "the trade balance"], "A", "Arbitrage.", "Interest parity"],
        ["HARD", "Dornbusch's overshooting model relies on", ["sticky goods prices and fast asset markets", "flexible prices everywhere", "fixed exchange rates", "no capital mobility"], "A", "1976.", "Theories"],
        ["HARD", "Triangular arbitrage removes inconsistencies among", ["cross exchange rates of three currencies", "spot and forward rates of one pair", "interest rates", "inflation rates"], "A", "Cross rates.", "Arbitrage"],
      ],
    },
    "IMF and the World Bank": {
      lesson: [
        { id: "tab", type: "table", caption: "Bretton Woods institutions (1944)", headers: ["Institution", "Role"], rows: [["IMF", "Short-term BoP support with conditionality, surveillance (Article IV), technical assistance; quotas determine contributions and votes; Special Drawing Rights (SDR basket: USD, EUR, CNY, JPY, GBP)"], ["World Bank Group", "IBRD (loans to middle-income countries), IDA (concessional credit to poorest), IFC (private sector), MIGA (guarantees), ICSID (disputes)"], ["Critiques", "Structural adjustment conditionality, governance and voting shares"]] },
      ],
      mcqs: [
        ["EASY", "The IMF and World Bank were created at the", ["Bretton Woods conference, 1944", "Uruguay Round", "Doha Round", "Paris Peace Conference"], "A", "History.", "Origins"],
        ["EASY", "The IMF mainly provides", ["short-term balance of payments support", "long-term project loans only", "trade dispute settlement", "foreign aid grants only"], "A", "Mandate.", "IMF"],
        ["MEDIUM", "The concessional lending arm of the World Bank is", ["IDA", "IBRD", "IFC", "MIGA"], "A", "Poorest countries.", "World Bank"],
        ["MEDIUM", "SDRs are", ["an international reserve asset created by the IMF", "a World Bank loan", "a tariff", "a currency board"], "A", "1969.", "IMF"],
        ["HARD", "Voting power in the IMF depends mainly on", ["member quotas", "population", "equal votes for all", "GDP growth"], "A", "Quota system.", "IMF"],
        ["HARD", "The World Bank arm that lends to private firms is", ["IFC", "IDA", "ICSID", "IBRD"], "A", "Private sector.", "World Bank"],
      ],
    },
  },

  "Public Economics": {
    "Market failure: public goods, externalities and asymmetric information": {
      lesson: [
        { id: "txt", type: "text", heading: "Sources of market failure", body: "Public goods are non-rival and non-excludable, so markets underprovide them (free-rider problem). Efficient provision requires the Samuelson condition: Σ MRS = MRT (vertical summation of marginal benefits). Externalities create gaps between private and social cost or benefit; a negative externality is overproduced, corrected by a Pigouvian tax equal to marginal external damage at the optimum. Asymmetric information, market power and incomplete markets also cause failure. Remedies: regulation, taxes and subsidies, public provision, property rights and tradable permits; markets for collusion are regulated by competition authorities to protect consumer welfare." },
        { id: "ex", type: "example", title: "Pigouvian tax", question: "MPC = 10 + Q, MEC = 4, demand P = 50 − Q.", steps: ["Social optimum: 50 − Q = 14 + Q → Q = 18"], answer: "Q* = 18 with a tax of 4 per unit (private output would be 20)" },
      ],
      mcqs: [
        ["EASY", "Public goods are", ["non-rival and non-excludable", "rival and excludable", "rival and non-excludable", "private goods sold by the state"], "A", "Definition.", "Public goods"],
        ["EASY", "A negative externality leads a market to", ["overproduce the good", "underproduce the good", "produce efficiently", "stop production"], "A", "Social cost ignored.", "Externalities"],
        ["MEDIUM", "The Samuelson condition for public goods is", ["Σ MRS = MRT", "MRS = MRT for each person", "P = MC", "MR = MC"], "A", "Vertical summation.", "Public goods"],
        ["MEDIUM", "A Pigouvian tax is set equal to", ["marginal external cost at the optimum", "average cost", "total damage", "zero"], "A", "Internalise.", "Externalities"],
        ["HARD", "With MPC = 10 + Q, MEC = 4 and demand 50 − Q, the socially optimal output is", ["18", "20", "25", "14"], "A", "50 − Q = 14 + Q.", "Externalities"],
        ["HARD", "The free-rider problem arises because public goods are", ["non-excludable", "rival", "costly to produce", "inferior"], "A", "Cannot exclude non-payers.", "Public goods"],
      ],
    },
    "Coase theorem and the environment as a public good": {
      lesson: [
        { id: "txt", type: "text", heading: "Coase", body: "Coase (1960): if property rights are well defined and transaction costs are zero, private bargaining yields the efficient outcome regardless of who holds the rights (the allocation of rights affects only distribution). With many parties or high transaction costs, bargaining fails and government action is needed." },
        { id: "env", type: "text", heading: "Environment", body: "Clean air and a stable climate are public goods; pollution is a negative externality and common-pool resources suffer the tragedy of the commons (Hardin), though Ostrom showed communities can manage commons. Instruments: command-and-control standards, Pigouvian taxes, tradable permits (cap-and-trade sets quantity, tax sets price), subsidies for abatement. Valuation: contingent valuation, hedonic pricing, travel cost." },
      ],
      mcqs: [
        ["EASY", "The Coase theorem requires", ["well-defined property rights and low transaction costs", "government ownership", "Pigouvian taxes", "monopoly"], "A", "Conditions.", "Coase"],
        ["EASY", "The tragedy of the commons refers to", ["overuse of open-access resources", "underuse of public parks", "monopoly pricing", "tax evasion"], "A", "Hardin.", "Environment"],
        ["MEDIUM", "Under Coase's conditions, the initial assignment of rights affects", ["only the distribution of gains", "the efficient output", "nothing at all", "transaction costs"], "A", "Invariance.", "Coase"],
        ["MEDIUM", "Cap-and-trade fixes the", ["total quantity of emissions", "price of emissions", "number of firms", "tax rate"], "A", "Quantity instrument.", "Instruments"],
        ["HARD", "Elinor Ostrom showed that common-pool resources", ["can be managed sustainably by communities", "must always be privatised", "cannot be managed", "are public goods"], "A", "Nobel 2009.", "Environment"],
        ["HARD", "Hedonic pricing values environmental quality through", ["differences in property prices", "surveys of willingness to pay", "travel costs", "tax receipts"], "A", "Revealed preference.", "Valuation"],
      ],
    },
    "Public revenue and principles of taxation": {
      lesson: [
        { id: "txt", type: "text", heading: "Revenue", body: "Tax revenue comes from direct taxes (income, corporate, wealth: burden cannot be shifted easily) and indirect taxes (GST, customs, excise: can be shifted). Non-tax revenue includes fees, fines, dividends of public enterprises, interest and spectrum or mineral royalties. Canons of taxation (Adam Smith): equity, certainty, convenience, economy." },
        { id: "tab", type: "table", caption: "Tax structures", headers: ["Type", "Average rate as income rises"], rows: [["Progressive", "Rises"], ["Proportional", "Constant"], ["Regressive", "Falls"], ["Degressive", "Rises at a diminishing rate"]] },
        { id: "eq", type: "text", heading: "Equity", body: "Benefit principle: pay according to benefits received. Ability-to-pay principle: horizontal equity (equals treated equally) and vertical equity (higher ability pays more), with equal, proportional or marginal sacrifice versions. The Laffer curve suggests revenue may fall beyond some tax rate." },
      ],
      mcqs: [
        ["EASY", "Income tax is an example of a", ["direct tax", "indirect tax", "non-tax revenue", "customs duty"], "A", "Not shifted.", "Revenue"],
        ["EASY", "A tax whose average rate rises with income is", ["progressive", "regressive", "proportional", "lump-sum"], "A", "Definition.", "Structure"],
        ["MEDIUM", "Adam Smith's canons of taxation include equity, certainty, convenience and", ["economy", "elasticity", "productivity", "simplicity only"], "A", "Wealth of Nations.", "Principles"],
        ["MEDIUM", "Vertical equity requires that", ["those with greater ability pay more", "everyone pays the same", "only the poor pay", "benefits determine payment"], "A", "Ability to pay.", "Principles"],
        ["HARD", "Dividends from public sector enterprises are", ["non-tax revenue", "direct tax", "indirect tax", "capital receipts always"], "A", "Classification.", "Revenue"],
        ["HARD", "The Laffer curve implies that beyond some rate, higher tax rates", ["may reduce revenue", "always raise revenue", "have no effect", "eliminate deficits"], "A", "Incentives.", "Principles"],
      ],
    },
    "Incidence and effects of taxation": {
      lesson: [
        { id: "txt", type: "text", heading: "Incidence", body: "Impact is on the person legally liable; incidence is on who finally bears the burden after shifting. For a per-unit tax in a competitive market, the side with the less elastic curve bears more: consumers' share = E_s/(E_s + |E_d|). Incidence is independent of which side legally pays. The deadweight loss ≈ ½ t ΔQ and rises with the square of the tax rate and with elasticities. Effects: on work, saving, investment and the allocation of resources (Ramsey rule: tax inelastic goods more)." },
        { id: "ex", type: "example", title: "Burden sharing", question: "E_s = 1, E_d = −0.5.", steps: ["Consumers' share = 1/(1 + 0.5)"], answer: "Consumers bear 2/3, producers 1/3" },
      ],
      mcqs: [
        ["EASY", "The incidence of a tax refers to", ["who finally bears the burden", "who pays it to the government", "the tax rate", "tax revenue"], "A", "Definition.", "Incidence"],
        ["EASY", "If demand is perfectly inelastic, a per-unit tax is borne by", ["consumers entirely", "producers entirely", "the government", "nobody"], "A", "No response.", "Incidence"],
        ["MEDIUM", "With E_s = 1 and E_d = −0.5, consumers bear", ["2/3 of the tax", "1/3 of the tax", "half", "all"], "A", "Formula.", "Incidence"],
        ["MEDIUM", "Doubling a per-unit tax raises the deadweight loss approximately", ["fourfold", "twofold", "not at all", "eightfold"], "A", "∝ t².", "Effects"],
        ["HARD", "The Ramsey rule suggests taxing more heavily goods with", ["inelastic demand", "elastic demand", "high quality", "low prices"], "A", "Minimise distortion.", "Effects"],
        ["HARD", "Statutory incidence on sellers versus buyers changes", ["nothing about the economic incidence", "the burden completely", "elasticities", "the deadweight loss"], "A", "Equivalence.", "Incidence"],
      ],
    },
    "Public expenditure and public debt": {
      lesson: [
        { id: "txt", type: "text", heading: "Expenditure", body: "Wagner's law: public expenditure grows faster than national income as economies develop. Peacock–Wiseman: displacement effect — spending rises in steps during crises and does not return to earlier levels. Expenditure is classified as revenue/capital, developmental/non-developmental, plan/non-plan (old Indian usage). Principles: maximum social advantage (Dalton) equates marginal social benefit of spending with marginal social sacrifice of taxation." },
        { id: "debt", type: "text", heading: "Public debt", body: "Debt may be internal or external, short or long term, marketable or non-marketable. Burden: internal debt is a transfer among citizens but can crowd out capital and require distorting taxes; external debt transfers resources abroad. Ricardian equivalence (Barro): with rational, forward-looking households, debt-financed tax cuts do not change consumption. Debt sustainability requires r < g or primary surpluses; the debt ratio evolves as Δd = (r − g)d − primary balance. Debt management uses sinking funds, refinancing, conversion and repayment." },
      ],
      mcqs: [
        ["EASY", "Wagner's law states that public expenditure", ["grows faster than national income as economies develop", "falls with growth", "is constant", "equals tax revenue"], "A", "Law of increasing state activity.", "Expenditure"],
        ["EASY", "The displacement effect is associated with", ["Peacock and Wiseman", "Wagner", "Dalton", "Barro"], "A", "Crises.", "Expenditure"],
        ["MEDIUM", "Ricardian equivalence implies debt-financed tax cuts", ["do not change consumption", "raise consumption strongly", "lower saving", "raise interest rates always"], "A", "Barro.", "Debt"],
        ["MEDIUM", "Dalton's principle of maximum social advantage equates", ["marginal social benefit of spending and marginal sacrifice of taxation", "revenue and expenditure", "debt and GDP", "taxes and subsidies"], "A", "Optimal budget.", "Expenditure"],
        ["HARD", "The debt-to-GDP ratio tends to fall without primary surpluses when", ["the growth rate exceeds the interest rate", "interest exceeds growth", "inflation is zero", "debt is external"], "A", "r − g < 0.", "Debt"],
        ["HARD", "Internal debt is said to impose a burden mainly through", ["crowding out of private capital and distortionary taxes", "transfer abroad", "devaluation", "no channel at all"], "A", "Intergenerational.", "Debt"],
      ],
    },
    "Budget, budget multiplier and fiscal policy": {
      lesson: [
        { id: "tab", type: "table", caption: "Deficit measures (India)", headers: ["Measure", "Definition"], rows: [["Revenue deficit", "Revenue expenditure − revenue receipts"], ["Fiscal deficit", "Total expenditure − (revenue receipts + non-debt capital receipts) = borrowing requirement"], ["Primary deficit", "Fiscal deficit − interest payments"], ["Effective revenue deficit", "Revenue deficit − grants for creation of capital assets"]] },
        { id: "fp", type: "text", heading: "Fiscal policy", body: "Countercyclical fiscal policy changes spending and taxes to stabilise output. The balanced-budget multiplier is 1 (Haavelmo). Fiscal policy affects growth, distribution and stability; its effectiveness depends on crowding out, Ricardian equivalence, openness and lags. Functional finance (Lerner) judges budgets by their effects, not balance." },
        { id: "ex", type: "example", title: "Deficits", question: "Total expenditure 100, revenue receipts 70, non-debt capital receipts 5, interest 20.", steps: ["FD = 100 − 75 = 25", "PD = 25 − 20"], answer: "Fiscal deficit 25; primary deficit 5" },
      ],
      mcqs: [
        ["EASY", "Fiscal deficit equals", ["total expenditure minus revenue receipts and non-debt capital receipts", "revenue expenditure minus revenue receipts", "interest payments", "exports minus imports"], "A", "Borrowing.", "Deficits"],
        ["EASY", "Primary deficit equals fiscal deficit minus", ["interest payments", "subsidies", "grants", "defence spending"], "A", "Definition.", "Deficits"],
        ["MEDIUM", "Expenditure 100, revenue receipts 70, non-debt capital receipts 5 and interest 20 give a primary deficit of", ["5", "25", "30", "45"], "A", "25 − 20.", "Deficits"],
        ["MEDIUM", "The balanced-budget multiplier theorem is associated with", ["Haavelmo", "Wagner", "Coase", "Pigou"], "A", "1945.", "Multiplier"],
        ["HARD", "Lerner's functional finance holds that budgets should be judged by", ["their effects on the economy", "whether they balance annually", "their size alone", "their debt level only"], "A", "Doctrine.", "Fiscal policy"],
        ["HARD", "Revenue deficit indicates", ["borrowing to finance current consumption expenditure", "capital formation", "a trade deficit", "interest income"], "A", "Quality of deficit.", "Deficits"],
      ],
    },
    "Cost–benefit analysis": {
      lesson: [
        { id: "f", type: "formula", label: "Decision criteria", expression: "NPV = Σ (B_t − C_t)/(1 + r)^t;  benefit–cost ratio = PV(B)/PV(C);  IRR: discount rate making NPV = 0" },
        { id: "txt", type: "text", heading: "Social CBA", body: "Social cost–benefit analysis values all effects (including externalities) at shadow prices reflecting true opportunity costs. Approaches: Little–Mirrlees (world prices as numeraire) and UNIDO guidelines (Dasgupta–Marglin–Sen; domestic consumption numeraire). Choice of social discount rate strongly affects long-lived projects; distributional weights may be applied. Accept projects with NPV > 0 (BCR > 1)." },
        { id: "ex", type: "example", title: "NPV", question: "Cost 100 now; benefits 60 in each of the next two years; r = 10%.", steps: ["60/1.1 + 60/1.21 = 54.55 + 49.59", "NPV = 104.13 − 100"], answer: "NPV ≈ 4.13 (accept)" },
      ],
      mcqs: [
        ["EASY", "A project is acceptable under CBA when", ["NPV is positive", "NPV is negative", "costs exceed benefits", "IRR is zero"], "A", "Rule.", "Criteria"],
        ["EASY", "Shadow prices reflect", ["true social opportunity costs", "market prices only", "tax rates", "historical costs"], "A", "Social CBA.", "Shadow prices"],
        ["MEDIUM", "Cost 100 now and benefits of 60 in each of two years at 10% give NPV of about", ["4.1", "20", "−4.1", "10"], "A", "Discounting.", "Criteria"],
        ["MEDIUM", "The internal rate of return is the discount rate at which", ["NPV equals zero", "benefits are maximum", "costs are zero", "BCR is 2"], "A", "Definition.", "Criteria"],
        ["HARD", "The Little–Mirrlees method uses as numeraire", ["world (border) prices", "domestic consumption", "labour hours", "gold"], "A", "OECD manual.", "Approaches"],
        ["HARD", "A higher social discount rate tends to", ["disfavour projects with long-term benefits", "favour long-lived projects", "have no effect", "raise all NPVs"], "A", "Discounting.", "Discounting"],
      ],
    },
  },
};
