import React, { useState, useEffect } from 'react';
import { Text, View, Button, FlatList, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

const apiUrl = 'http://localhost:3000/compromissos';

export default function App() {
  const [compromissos, setCompromissos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [anotacoes, setAnotacoes] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [status, setStatus] = useState('pendente');

  useEffect(() => {
    axios.get(apiUrl)
      .then(response => {
        setCompromissos(response.data);
      })
      .catch(error => console.error(error));
  }, []);

  const cadastrarCompromisso = () => {
    const novoCompromisso = { titulo, anotacoes, data, hora, status };

    axios.post(apiUrl, novoCompromisso)
      .then(response => {
        setCompromissos([...compromissos, response.data]);
        setTitulo('');
        setAnotacoes('');
        setData('');
        setHora('');
      })
      .catch(error => console.error(error));
  };

  const removerCompromisso = (id) => {
    axios.delete(`${apiUrl}/${id}`)
      .then(() => {
        setCompromissos(compromissos.filter(comp => comp.id !== id));
      })
      .catch(error => console.error(error));
  };

  const alterarStatus = (id, novoStatus) => {
    axios.put(`${apiUrl}/${id}`, { status: novoStatus })
      .then(() => {
        const compromissoAlterado = compromissos.map(comp =>
          comp.id === id ? { ...comp, status: novoStatus } : comp
        );
        setCompromissos(compromissoAlterado);
      })
      .catch(error => console.error(error));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📅 Agenda de Compromissos</Text>

      <ScrollView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Título"
          value={titulo}
          onChangeText={setTitulo}
        />
        <TextInput
          style={styles.input}
          placeholder="Anotações"
          value={anotacoes}
          onChangeText={setAnotacoes}
        />
        <TextInput
          style={styles.input}
          placeholder="Data (DD/MM/AAAA)"
          value={data}
          onChangeText={setData}
        />
        <TextInput
          style={styles.input}
          placeholder="Hora (HH:MM)"
          value={hora}
          onChangeText={setHora}
        />

        <TouchableOpacity style={styles.btnCadastrar} onPress={cadastrarCompromisso}>
          <Text style={styles.btnText}>➕ Cadastrar Compromisso</Text>
        </TouchableOpacity>
      </ScrollView>

      <FlatList
        data={compromissos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text style={styles.text}>{item.anotacoes}</Text>
            <Text style={styles.text}>{item.data} - {item.hora}</Text>
            <Text style={[styles.status, item.status === 'concluído' && styles.concluido]}>
              Status: {item.status}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.btnRemover} onPress={() => removerCompromisso(item.id)}>
                <Text style={styles.btnText}>🗑 Remover</Text>
              </TouchableOpacity>

              {item.status !== 'concluído' && (
                <TouchableOpacity style={styles.btnConcluir} onPress={() => alterarStatus(item.id, 'concluído')}>
                  <Text style={styles.btnText}>✅ Concluir</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#2C3E50',
  },
  form: {
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  btnCadastrar: {
    backgroundColor: '#3498DB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34495E',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    color: '#555',
  },
  status: {
    marginTop: 5,
    fontWeight: 'bold',
    color: '#E67E22',
  },
  concluido: {
    color: '#27AE60',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  btnRemover: {
    backgroundColor: '#E74C3C',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },
  btnConcluir: {
    backgroundColor: '#2ECC71',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
  },
});
