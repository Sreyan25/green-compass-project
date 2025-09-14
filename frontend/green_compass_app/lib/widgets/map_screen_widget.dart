import 'package:flutter/material.dart';

class MapScreenWidget extends StatefulWidget {
  const MapScreenWidget({super.key});

  @override
  State<MapScreenWidget> createState() => _MapScreenWidgetState();
}

class _MapScreenWidgetState extends State<MapScreenWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _fadeAnimation;

  List<String> locations = ['Location 1', 'Location 2', 'Location 3'];

  @override
  void initState() {
    super.initState();

    _controller = AnimationController(
      duration: const Duration(seconds: 1),
      vsync: this,
    );

    _fadeAnimation = Tween<double>(begin: 0, end: 1).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeIn),
    );

    _controller.forward(); // start animation on load
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _addLocation() {
    setState(() {
      locations.add('Location ${locations.length + 1}');
      _controller.reset();
      _controller.forward();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Green Compass Map'),
      ),
      body: Column(
        children: [
          // Animated Map Placeholder
          FadeTransition(
            opacity: _fadeAnimation,
            child: Container(
              height: 250,
              color: Colors.green[100],
              child: const Center(
                child: Text(
                  'Map Placeholder',
                  style: TextStyle(fontSize: 28, color: Colors.green),
                ),
              ),
            ),
          ),
          const SizedBox(height: 20),
          Expanded(
            child: ListView.builder(
              itemCount: locations.length,
              itemBuilder: (context, index) {
                return GestureDetector(
                  onTap: () {
                    // Animate location card expansion
                    showModalBottomSheet(
                      context: context,
                      builder: (context) {
                        return Container(
                          height: 200,
                          color: Colors.green[50],
                          child: Center(
                            child: Text(
                              '${locations[index]} Details',
                              style: const TextStyle(
                                  fontSize: 24, color: Colors.green),
                            ),
                          ),
                        );
                      },
                    );
                  },
                  child: Card(
                    margin:
                        const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    child: ListTile(
                      leading: const Icon(Icons.location_on, color: Colors.green),
                      title: Text(locations[index]),
                      subtitle: const Text('Click for details'),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        backgroundColor: Colors.green,
        onPressed: _addLocation,
        child: const Icon(Icons.add),
      ),
    );
  }
}
