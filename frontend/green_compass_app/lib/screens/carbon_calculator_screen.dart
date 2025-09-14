import 'package:flutter/material.dart';
import '../services/api_service.dart'; // <-- Ensure this import is here

class CarbonCalculatorScreen extends StatefulWidget {
  const CarbonCalculatorScreen({super.key});

  @override
  State<CarbonCalculatorScreen> createState() => _CarbonCalculatorScreenState();
}

class _CarbonCalculatorScreenState extends State<CarbonCalculatorScreen> {
  final ApiService _apiService = ApiService();
  final _distanceController = TextEditingController();
  String _resultMessage = '';
  bool _isLoading = false;

  void _calculateFootprint() async {
    if (_distanceController.text.isEmpty) return;
    setState(() { _isLoading = true; _resultMessage = ''; });
    try {
      final distance = int.parse(_distanceController.text);
      final co2e = await _apiService.calculateCarbon('car', distance);
      setState(() {
        _resultMessage = 'Your trip of $distance km would generate approximately\n${co2e.toStringAsFixed(2)} kg of CO₂e.';
      });
    } catch (e) {
      setState(() { _resultMessage = 'Error: Could not calculate footprint.'; });
    } finally {
      setState(() { _isLoading = false; });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Carbon Footprint Calculator')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text('Estimate Your Trip\'s Carbon Footprint', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold), textAlign: TextAlign.center),
            const SizedBox(height: 20),
            TextField(
              controller: _distanceController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'Distance of Trip (in km)', border: OutlineInputBorder(), suffixIcon: Icon(Icons.directions_car)),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: _isLoading ? null : _calculateFootprint,
              style: ElevatedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text('Calculate'),
            ),
            const SizedBox(height: 30),
            if (_isLoading) const Center(child: CircularProgressIndicator()),
            if (_resultMessage.isNotEmpty)
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(color: Colors.green.shade50, borderRadius: BorderRadius.circular(8), border: Border.all(color: Colors.green.shade200)),
                child: Text(_resultMessage, style: const TextStyle(fontSize: 18, color: Colors.black87), textAlign: TextAlign.center),
              ),
          ],
        ),
      ),
    );
  }
}