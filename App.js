/**
 * IMBA Test App - Vollständige Test Suite
 */

import React, {useState, useRef} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { open } from 'react-native-quick-sqlite';
import { TcpSocket } from 'react-native-tcp-socket';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [testCount, setTestCount] = useState(0);
  const [hermesStatus, setHermesStatus] = useState('Prüfe...');
  const [currentTest, setCurrentTest] = useState('Kein Test');

  // React Native Animated Values
  const scaleValue = useRef(new Animated.Value(1)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;
  const translateXValue = useRef(new Animated.Value(0)).current;

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
  };

  // Hermes Test
  React.useEffect(() => {
    try {
      if (global.HermesInternal) {
        setHermesStatus('✅ Hermes aktiviert');
      } else {
        setHermesStatus('❌ Hermes nicht aktiviert');
      }
    } catch (error) {
      setHermesStatus('❌ Hermes Test fehlgeschlagen');
    }
  }, []);

  const handleTest = () => {
    setTestCount(prev => prev + 1);
    Alert.alert('Test erfolgreich!', `Test #${testCount + 1} ausgeführt`);
  };

  const testHermesPerformance = () => {
    const start = Date.now();
    
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.sin(i) * Math.cos(i);
    }
    
    const end = Date.now();
    const duration = end - start;
    
    setCurrentTest(`✅ Hermes Test abgeschlossen in ${duration}ms - Ergebnis: ${result.toFixed(2)}`);
    Alert.alert('Hermes Performance', `Hermes Test abgeschlossen in ${duration}ms\nErgebnis: ${result.toFixed(2)}`);
  };

  const runPerformanceBenchmark = () => {
    setCurrentTest('Führe Performance Benchmark aus...');
    
    const startTime = Date.now();
    const results = [];
    
    // 1. Mathematische Berechnungen
    const mathStart = Date.now();
    let mathResult = 0;
    for (let i = 0; i < 100000; i++) {
      mathResult += Math.sin(i) * Math.cos(i) + Math.sqrt(i);
    }
    const mathTime = Date.now() - mathStart;
    results.push({name: 'Mathematische Berechnungen', time: mathTime, result: mathResult});
    
    // 2. Array Operationen
    const arrayStart = Date.now();
    const arr = [];
    for (let i = 0; i < 50000; i++) {
      arr.push(i * i);
    }
    const arraySum = arr.reduce((sum, val) => sum + val, 0);
    const arrayTime = Date.now() - arrayStart;
    results.push({name: 'Array Operationen', time: arrayTime, result: arraySum});
    
    // 3. String Manipulation
    const stringStart = Date.now();
    let str = '';
    for (let i = 0; i < 10000; i++) {
      str += `Test${i}`;
    }
    const stringTime = Date.now() - stringStart;
    results.push({name: 'String Manipulation', time: stringTime, result: str.length});
    
    // 4. Object Operations
    const objectStart = Date.now();
    const obj = {};
    for (let i = 0; i < 50000; i++) {
      obj[`key${i}`] = i * 2;
    }
    const objectTime = Date.now() - objectStart;
    results.push({name: 'Object Operations', time: objectTime, result: Object.keys(obj).length});
    
    // 5. JSON Operations
    const jsonStart = Date.now();
    const jsonData = {items: []};
    for (let i = 0; i < 5000; i++) {
      jsonData.items.push({id: i, value: i * 3});
    }
    const jsonString = JSON.stringify(jsonData);
    const jsonParsed = JSON.parse(jsonString);
    const jsonTime = Date.now() - jsonStart;
    results.push({name: 'JSON Operations', time: jsonTime, result: jsonParsed.items.length});
    
    const totalTime = Date.now() - startTime;
    const avgTime = totalTime / results.length;
    
    // Log to Metro console
    console.log('🚀 PERFORMANCE BENCHMARK RESULTS 🚀');
    console.log('📱 Engine: Hermes');
    console.log(`⏱️  Total Time: ${totalTime}ms`);
    console.log(`📊 Average Time: ${avgTime.toFixed(0)}ms`);
    console.log('📋 Detailed Results:');
    results.forEach((result, index) => {
      console.log(`   ${index + 1}. ${result.name}: ${result.time}ms (result: ${result.result})`);
    });
    console.log('🚀 END BENCHMARK 🚀');
    
    const benchmarkResult = `🚀 PERFORMANCE BENCHMARK RESULTS 🚀
📱 Engine: Hermes
⏱️  Total Time: ${totalTime}ms
📊 Average Time: ${avgTime.toFixed(0)}ms
📋 Detailed Results:
${results.map((result, index) => `   ${index + 1}. ${result.name}: ${result.time}ms (result: ${result.result})`).join('\n')}
🚀 END BENCHMARK 🚀`;

    setCurrentTest(`✅ Benchmark abgeschlossen: ${totalTime}ms total`);
    Alert.alert('Performance Benchmark', benchmarkResult);
  };

  // Test Animationen mit React Native Animated
  const testAnimation = async () => {
    try {
      setCurrentTest('Teste Animationen...');
      
      // Komplexe Animationen mit React Native Animated
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1.5,
          useNativeDriver: true,
          tension: 100,
          friction: 10,
        }),
        Animated.timing(rotateValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(translateXValue, {
          toValue: 50,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Zurück zur Ausgangsposition
        Animated.parallel([
          Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
            tension: 100,
            friction: 10,
          }),
          Animated.timing(rotateValue, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(translateXValue, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setCurrentTest('✅ Animationen funktionieren perfekt!');
          Alert.alert('Animation Test', '✅ Animationen funktionieren perfekt!\nReact Native Animated erfolgreich!');
        });
      });
      
    } catch (error) {
      setCurrentTest('❌ Animation Fehler: ' + error.message);
      Alert.alert('Animation Fehler', `❌ ${error.message}`);
    }
  };

  // Test SQLite
  const testSQLite = async () => {
    try {
      setCurrentTest('Teste SQLite...');
      
      const db = open({
        name: 'test.db',
        location: 'default',
      });
      
      // Erstelle Tabellen
      db.execute(`
        CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          price REAL NOT NULL
        );
      `);
      
      db.execute(`
        CREATE TABLE IF NOT EXISTS sales (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_id INTEGER,
          quantity INTEGER NOT NULL,
          total REAL NOT NULL,
          FOREIGN KEY (product_id) REFERENCES products (id)
        );
      `);
      
      // Füge Testdaten ein
      db.execute(`
        INSERT INTO products (name, price) VALUES 
        ('Test Produkt 1', 10.99),
        ('Test Produkt 2', 15.50),
        ('Test Produkt 3', 8.75);
      `);
      
      db.execute(`
        INSERT INTO sales (product_id, quantity, total) VALUES 
        (1, 2, 21.98),
        (2, 1, 15.50),
        (3, 3, 26.25);
      `);
      
      // Führe JOIN Query aus
      const result = db.execute(`
        SELECT p.name, s.quantity, s.total 
        FROM products p 
        JOIN sales s ON p.id = s.product_id
      `);
      
      setCurrentTest(`✅ SQLite funktioniert perfekt! ${result.rows.length} Verkäufe gefunden`);
      Alert.alert('SQLite Test', `✅ SQLite funktioniert perfekt!\n${result.rows.length} Verkäufe gefunden\nJSI Interface aktiv`);
      
      db.close();
    } catch (error) {
      setCurrentTest('❌ SQLite Fehler: ' + error.message);
      Alert.alert('SQLite Fehler', `❌ ${error.message}`);
    }
  };

  // Test TCP Socket
  const testTCP = async () => {
    try {
      setCurrentTest('Teste TCP Socket...');
      
      const socket = new TcpSocket();
      
      socket.connect({
        host: 'google.com',
        port: 80,
      }, () => {
        setCurrentTest('✅ TCP Socket Verbindung erfolgreich');
        Alert.alert('TCP Socket Test', '✅ TCP Socket Verbindung erfolgreich!\nDrucker-Kommunikation möglich');
        socket.destroy();
      });
      
      socket.on('error', (error) => {
        setCurrentTest('❌ TCP Socket Fehler: ' + error.message);
        Alert.alert('TCP Socket Fehler', `❌ ${error.message}`);
      });
      
    } catch (error) {
      setCurrentTest('❌ TCP Socket Fehler: ' + error.message);
      Alert.alert('TCP Socket Fehler', `❌ ${error.message}`);
    }
  };

  // Animated Styles
  const animatedStyle = {
    transform: [
      { scale: scaleValue },
      { rotate: rotateValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }) },
      { translateX: translateXValue },
    ],
  };

  return (
    <SafeAreaView style={[styles.container, backgroundStyle]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        
        <View style={styles.header}>
          <Text style={styles.title}>IMBA Test App</Text>
          <Text style={styles.subtitle}>Vollständige Test Suite</Text>
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>🚀 Hermes Engine Test</Text>
          <Text style={styles.testInfo}>Status: {hermesStatus}</Text>
          
          <TouchableOpacity style={styles.testButton} onPress={testHermesPerformance}>
            <Text style={styles.buttonText}>Hermes Performance Test</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>⚡ Performance Benchmark</Text>
          <Text style={styles.testInfo}>Status: {currentTest}</Text>
          
          <TouchableOpacity style={styles.benchmarkButton} onPress={runPerformanceBenchmark}>
            <Text style={styles.buttonText}>Performance Benchmark</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>🎬 Animation Test</Text>
          <Text style={styles.testInfo}>Status: {currentTest}</Text>
          
          <TouchableOpacity style={styles.testButton} onPress={testAnimation}>
            <Text style={styles.buttonText}>Animation Test</Text>
          </TouchableOpacity>
          
          <Animated.View style={[styles.animatedBox, animatedStyle]} />
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>🗄️ SQLite Test</Text>
          <Text style={styles.testInfo}>Status: {currentTest}</Text>
          
          <TouchableOpacity style={styles.testButton} onPress={testSQLite}>
            <Text style={styles.buttonText}>SQLite Test</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>🌐 TCP Socket Test</Text>
          <Text style={styles.testInfo}>Status: {currentTest}</Text>
          
          <TouchableOpacity style={styles.testButton} onPress={testTCP}>
            <Text style={styles.buttonText}>TCP Socket Test</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testContainer}>
          <Text style={styles.testTitle}>🔧 Basic Test</Text>
          <Text style={styles.testInfo}>Tests ausgeführt: {testCount}</Text>
          
          <TouchableOpacity style={styles.testButton} onPress={handleTest}>
            <Text style={styles.buttonText}>Basic Test</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#4CAF50',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  testContainer: {
    margin: 15,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  testTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  testInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  testButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  benchmarkButton: {
    backgroundColor: '#FF9800',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  animatedBox: {
    width: 100,
    height: 100,
    backgroundColor: '#6200EE',
    borderRadius: 15,
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
});