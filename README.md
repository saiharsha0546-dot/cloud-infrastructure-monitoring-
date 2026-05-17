# Infrastructure Monitoring Dashboard Stack

Professional-grade monitoring project using **Prometheus**, **Grafana**, and **Docker**.

## 🚀 Quick Start

1. **Clone the project**
2. **Launch the stack**:
   ```bash
   docker-compose up -d
   ```
3. **Access Services**:
   - **Grafana**: [http://localhost:3000](http://localhost:3000) (User: `admin`, Pass: `admin`)
   - **Prometheus**: [http://localhost:9090](http://localhost:9090)
   - **Node Exporter**: [http://localhost:9100](http://localhost:9100)

## 📁 Project Structure

- `prometheus/`: Contains scrape configs and alerting rules.
- `grafana/`: provisioning folder for automated datasource and dashboard setup.
- `alertmanager/`: Alert routing and notification logic.

## 🛠 Features

- **Automated Provisioning**: Dashboards load automatically on startup.
- **Node Exporter**: Real-time Linux kernel/hardware metrics.
- **Alerting**: Pre-configured rules for CPU > 80%, Disk < 10%, and Node Downtime.
- **Network Isolation**: All services run in a dedicated `monitoring` bridge network.

## 📈 Monitoring Metrics

| Metric | PromQL Source |
|--------|---------------|
| CPU Usage | `node_cpu_seconds_total` |
| RAM Usage | `node_memory_MemTotal_bytes` |
| Disk I/O | `node_disk_io_time_seconds_total` |
| Network | `node_network_receive_bytes_total` |
