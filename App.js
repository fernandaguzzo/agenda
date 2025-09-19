import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

const apiUrl = 'http://10.110.12.31:5000/compromissos'; 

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
        setTitulo(''); setAnotacoes(''); setData(''); setHora('');
      })
      .catch(error => console.error(error));
  };

  const removerCompromisso = (id) => {
    axios.delete(`${apiUrl}/${id}`)
      .then(() => setCompromissos(compromissos.filter(comp => comp.id !== id)))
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
      <Text style={styles.header}>Agenda</Text>

      <View style={styles.cardForm}>
        <ScrollView>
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
            <Text style={styles.btnText}>Cadastrar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <FlatList
        data={compromissos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardItem}>
            <View style={styles.cardHeader}>
              <Text style={styles.titulo}>{item.titulo}</Text>
              <Text style={[styles.status, item.status === 'concluído' && styles.concluido]}>
                {item.status === 'concluído' ? 'Concluído' : 'Pendente'}
              </Text>
            </View>
            <Text style={styles.text}>{item.anotacoes}</Text>
            <Text style={styles.text}>{item.data} • {item.hora}</Text>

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
    marginTop: 40,
    flex: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1F2937',
  },
  cardForm: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 15,
    backgroundColor: '#F9FAFB',
  },
  btnCadastrar: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
  cardItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  titulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111827',
  },
  text: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 4,
  },
  status: {
    fontWeight: '600',
    color: '#F59E0B',
  },
  concluido: {
    color: '#10B981',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 10,
  },
  btnRemover: {
    backgroundColor: '#DC2626',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 6,
    alignItems: 'center',
  },
  btnConcluir: {
    backgroundColor: '#16A34A',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 6,
    alignItems: 'center',
  },
});
