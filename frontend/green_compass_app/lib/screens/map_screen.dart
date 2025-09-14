import 'package:flutter/material.dart';

class MapScreen extends StatelessWidget {
  const MapScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Green Compass Map'),
        backgroundColor: Colors.green,
      ),
      body: Column(
        children: [
          Container(
            height: 200,
            color: Colors.green[100],
            child: const Center(
              child: Text(
                'Map Placeholder',
                style: TextStyle(fontSize: 24, color: Colors.green),
              ),
            ),
          ),
          const SizedBox(height: 20),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0),
            child: Column(
              children: const [
                ListTile(
                  leading: Icon(Icons.location_on, color: Colors.green),
                  title: Text('Location 1'),
                  subtitle: Text('Details about Location 1'),
                ),
                ListTile(
                  leading: Icon(Icons.location_on, color: Colors.green),
                  title: Text('Location 2'),
                  subtitle: Text('Details about Location 2'),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

void main() {
  runApp(const MaterialApp(
    home: MapScreen(),
  ));
}
