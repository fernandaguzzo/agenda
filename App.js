import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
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
      .then(response => setCompromissos(response.data))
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
      <Text style={styles.header}>Agenda de Compromissos</Text>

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
          placeholder="Data"
          value={data}
          onChangeText={setData}
        />
        <TextInput
          style={styles.input}
          placeholder="Hora"
          value={hora}
          onChangeText={setHora}
        />

        <TouchableOpacity style={styles.btnCadastrar} onPress={cadastrarCompromisso}>
          <Text style={styles.btnText}>Cadastrar Compromisso</Text>
        </TouchableOpacity>
      </ScrollView>

      <FlatList
        data={compromissos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text style={styles.text}>{item.anotacoes}</Text>
            <Text style={styles.text}>{item.data} • {item.hora}</Text>
            <Text style={[styles.status, item.status === 'concluído' && styles.concluido]}>
              {item.status === 'concluído' ? 'Concluído' : 'Pendente'}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.btnRemover} onPress={() => removerCompromisso(item.id)}>
                <Text style={styles.btnText}>Remover</Text>
              </TouchableOpacity>

              {item.status !== 'concluído' && (
                <TouchableOpacity style={styles.btnConcluir} onPress={() => alterarStatus(item.id, 'concluído')}>
                  <Text style={styles.btnText}>Concluir</Text>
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
    marginTop: 50,
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 15,
  },
  form: {
    marginBottom: 15,
  },
  input: {
    padding: 14,
    borderRadius: 2,
    marginBottom: 8,
    borderWidth: 1,
    fontSize: 15,
  },
  btnCadastrar: {
    backgroundColor: 'purple',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  btnText: {
    color: '#fff',

  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    marginBottom: 3,
  },
  status: {
    marginTop: 6,
    fontWeight: 'bold',
    color: '#E67E22',
  },
  concluido: {
    color: '#27AE60',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  btnRemover: {
    backgroundColor: '#E74C3C',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 6,
    alignItems: 'center',
  },
  btnConcluir: {
    backgroundColor: '#2ECC71',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginLeft: 6,
    alignItems: 'center',
  },
});
