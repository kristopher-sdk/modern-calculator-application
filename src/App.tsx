import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './components/Container';
import './calculator.css';

interface HistoryItem {
  id: string;
  expression: string;
  result: string;
}

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const addToHistory = (expression: string, result: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      expression,
      result
    };
    setHistory(prev => [newItem, ...prev].slice(0, 5));
  };

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const backspace = () => {
    if (!waitingForOperand && display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operation) {
      const currentValue = previousValue || '0';
      const prevValue = parseFloat(currentValue);
      let newValue = prevValue;

      switch (operation) {
        case '+':
          newValue = prevValue + inputValue;
          break;
        case '−':
          newValue = prevValue - inputValue;
          break;
        case '×':
          newValue = prevValue * inputValue;
          break;
        case '÷':
          newValue = prevValue / inputValue;
          break;
      }

      const expression = `${currentValue} ${operation} ${display}`;
      const result = newValue.toString();
      
      addToHistory(expression, result);
      setDisplay(result);
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay((value * -1).toString());
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay((value / 100).toString());
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app">
      <Container>
        <div className="calculator-wrapper">
          <motion.div 
            className="calculator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="display"
              key={display}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.1 }}
            >
              {display}
            </motion.div>
            
            <div className="buttons">
              <motion.button 
                className="btn function" 
                onClick={clear}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                AC
              </motion.button>
              <motion.button 
                className="btn function" 
                onClick={backspace}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⌫
              </motion.button>
              <motion.button 
                className="btn function" 
                onClick={inputPercent}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                %
              </motion.button>
              <motion.button 
                className="btn operator" 
                onClick={() => performOperation('÷')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ÷
              </motion.button>

              <motion.button 
                className="btn" 
                onClick={() => inputDigit('7')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                7
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('8')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                8
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('9')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                9
              </motion.button>
              <motion.button 
                className="btn operator" 
                onClick={() => performOperation('×')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ×
              </motion.button>

              <motion.button 
                className="btn" 
                onClick={() => inputDigit('4')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                4
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('5')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                5
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('6')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                6
              </motion.button>
              <motion.button 
                className="btn operator" 
                onClick={() => performOperation('−')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                −
              </motion.button>

              <motion.button 
                className="btn" 
                onClick={() => inputDigit('1')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                1
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('2')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                2
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('3')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                3
              </motion.button>
              <motion.button 
                className="btn operator" 
                onClick={() => performOperation('+')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                +
              </motion.button>

              <motion.button 
                className="btn" 
                onClick={toggleSign}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ±
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={() => inputDigit('0')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                0
              </motion.button>
              <motion.button 
                className="btn" 
                onClick={inputDecimal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                .
              </motion.button>
              <motion.button 
                className="btn operator equals" 
                onClick={() => performOperation('=')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                =
              </motion.button>
            </div>
          </motion.div>

          <motion.div 
            className="history-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="history-header">
              <h2>History</h2>
              {history.length > 0 && (
                <motion.button 
                  className="clear-history"
                  onClick={clearHistory}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear
                </motion.button>
              )}
            </div>
            <div className="history-list">
              <AnimatePresence>
                {history.length === 0 ? (
                  <motion.div 
                    className="history-empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    No calculations yet
                  </motion.div>
                ) : (
                  history.map((item) => (
                    <motion.div
                      key={item.id}
                      className="history-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(158, 127, 255, 0.1)' }}
                    >
                      <div className="history-expression">{item.expression}</div>
                      <div className="history-result">= {item.result}</div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}

export default App;
